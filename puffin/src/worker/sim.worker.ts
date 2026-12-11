/**
 * 继电保护仿真 Web Worker：将三段式电流保护高频步进求解与波形采样放在独立线程执行
 */

import { FaultConfig, OperationMode } from '@/core/power/faultSolver';
import {
  ThreeStageSettings,
  ThreeStageState,
  applyFaultAction,
  closeBreakerAction,
  createInitialThreeStageState,
  resetSignalsAction,
  stepThreeStage,
} from '@/core/relay/threeStageProtection';

export type SimWorkerRequest =
  | { type: 'RESET' }
  | { type: 'SET_RUNNING'; running: boolean }
  | { type: 'SINGLE_STEP'; dtSec?: number }
  | { type: 'SET_MODE'; mode: OperationMode }
  | { type: 'SET_FAULT'; fault: FaultConfig }
  | { type: 'SET_SETTINGS'; settings: Partial<ThreeStageSettings> }
  | { type: 'CLOSE_BREAKER' }
  | { type: 'RESET_SIGNALS' };

export type SimWorkerResponse = {
  type: 'SNAPSHOT';
  running: boolean;
  state: ThreeStageState;
};

let state: ThreeStageState = createInitialThreeStageState();
let running = false;
let timerId: ReturnType<typeof setInterval> | null = null;

function broadcast() {
  const msg: SimWorkerResponse = { type: 'SNAPSHOT', running, state };
  self.postMessage(msg);
}

function stopLoop() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  running = false;
}

function startLoop() {
  if (timerId !== null) return;
  running = true;
  // 每 50ms 推进 2 个 10ms 步（20ms 仿真时间 / 50ms 实际时间，略慢于实时以便清晰观察 0.5s/1.0s 延时走时与故障跳闸过程）
  timerId = setInterval(() => {
    state = stepThreeStage(state, 0.01);
    state = stepThreeStage(state, 0.01);
    broadcast();
  }, 40);
}

self.onmessage = (ev: MessageEvent<SimWorkerRequest>) => {
  const req = ev.data;
  switch (req.type) {
    case 'RESET':
      stopLoop();
      state = createInitialThreeStageState();
      broadcast();
      break;
    case 'SET_RUNNING':
      if (req.running) {
        startLoop();
      } else {
        stopLoop();
      }
      broadcast();
      break;
    case 'SINGLE_STEP':
      stopLoop();
      state = stepThreeStage(state, req.dtSec ?? 0.01);
      broadcast();
      break;
    case 'SET_MODE':
      state = { ...state, mode: req.mode };
      state = applyFaultAction(state, state.fault);
      broadcast();
      break;
    case 'SET_FAULT':
      state = applyFaultAction(state, req.fault);
      broadcast();
      break;
    case 'SET_SETTINGS':
      state = { ...state, settings: { ...state.settings, ...req.settings } };
      broadcast();
      break;
    case 'CLOSE_BREAKER':
      state = closeBreakerAction(state);
      broadcast();
      break;
    case 'RESET_SIGNALS':
      state = resetSignalsAction(state);
      broadcast();
      break;
  }
};

// 初始化时主动广播一次初始状态
broadcast();
