"""Prepare the tabletop models from a locally licensed Three.js Assets library.

Run with Blender --background --factory-startup --python-exit-code 1
--python scripts/prepare-grid-models.py -- <threejsassets-directory>.
"""

import sys
from pathlib import Path

import bpy


OUTPUT = Path(__file__).resolve().parents[1] / "src/components/scene/local-models"

PALETTE = {
    "galvanized": (0xB3BDC4, 0.36, 0.64),
    "concrete": (0x9C9687, 0.0, 0.91),
    "porcelain": (0x956453, 0.0, 0.52),
    "timber": (0x786549, 0.0, 0.87),
    "rubber": (0x484B4A, 0.0, 0.85),
    "cabinet": (0x778984, 0.2, 0.69),
    "warning": (0xA97436, 0.0, 0.75),
}


def linear_color(channel):
    srgb = channel / 255
    return srgb / 12.92 if srgb < 0.04045 else ((srgb + 0.055) / 1.055) ** 2.4


def create_material(name):
    color, metalness, roughness = PALETTE[name]
    material = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = tuple(linear_color((color >> shift) & 255) for shift in (16, 8, 0)) + (1,)
    shader.inputs["Metallic"].default_value = metalness
    shader.inputs["Roughness"].default_value = roughness
    return material


def tower_material(part, source_material, points):
    if part == "masonry":
        return "concrete"
    # Remove the cantilevered street transformer, its feeder, and the effect geometry.
    if any(z > 2.0 and abs(x) > 0.30 for x, _, z in points):
        return None
    if part == "metalwork":
        return "galvanized"
    if source_material == "offwhite":
        return "porcelain"
    return None


def rural_material(part, source_material, _points):
    if part in {"foliage", "groundcover", "lights"}:
        return None
    if part == "masonry":
        return "concrete"
    if part == "timberwork":
        return "timber"
    if source_material in {"offwhite", "white"}:
        return "porcelain"
    if source_material in {"black", "darkGrey"}:
        return "rubber"
    return "galvanized"


def cabinet_material(part, _source_material, _points):
    return {"steelwork": "cabinet", "cabling": "rubber", "markings": "warning"}[part]


def tower_position(point):
    x, y, z = point
    # Rotate the asset so the crossarms run along local X and size it for the tabletop.
    return (-y * 0.70, x * 0.40, z * 0.38)


def scaled_position(point, factor):
    return tuple(axis * factor for axis in point)


def export_model(source, name, material_for_face, position, anchors=()):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    vertices, faces, face_styles = [], [], []
    vertex_indices = {}
    for obj in bpy.context.scene.objects:
        if obj.type != "MESH":
            continue
        locations = [obj.matrix_world @ vertex.co for vertex in obj.data.vertices]
        for face in obj.data.polygons:
            points = [locations[index] for index in face.vertices]
            style = material_for_face(obj.name, obj.data.materials[face.material_index].name, points)
            if style is None:
                continue
            indices = []
            for point in points:
                vertex = tuple(round(value, 6) for value in position(point))
                if vertex not in vertex_indices:
                    vertex_indices[vertex] = len(vertices)
                    vertices.append(vertex)
                indices.append(vertex_indices[vertex])
            if len(set(indices)) == len(indices):
                faces.append(indices)
                face_styles.append(style)

    if not faces:
        raise ValueError(f"No matching geometry in {source}")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    styles = list(dict.fromkeys(face_styles))
    for style in styles:
        mesh.materials.append(create_material(style))
    for polygon, style in zip(mesh.polygons, face_styles, strict=True):
        polygon.material_index = styles.index(style)
    mesh.validate()

    model = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(model)
    for label, point in anchors:
        anchor = bpy.data.objects.new(label, None)
        anchor.parent = model
        anchor.location = position(point)
        bpy.context.collection.objects.link(anchor)

    OUTPUT.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(OUTPUT / f"{name}.glb"), export_format="GLB")


def prepare(library):
    export_model(
        library / "cyberpunk-editable/authoring/power_pylon/files/power_pylon.authoring.glb",
        "transmission-tower", tower_material, tower_position,
        # Points measured at the bottom of the asset's two lower and one upper insulator strings.
        (("phase-a", (0, 0.39, 3.58)), ("phase-b", (0, -0.39, 3.58)), ("phase-c", (0, -0.47, 4.18))),
    )
    export_model(
        library / "city-tokyo-editable/authoring/rural_power_pole_01/files/rural_power_pole_01.authoring.glb",
        "rural-pole", rural_material, lambda point: scaled_position(point, 0.157),
        tuple((label, (x, -0.07, 5.74)) for label, x in zip(("phase-a", "phase-b", "phase-c"), (-0.68, 0, 0.68))),
    )
    export_model(
        library / "bunker-facility-editable/authoring/transformer_cabinet/files/transformer_cabinet.authoring.glb",
        "station-cabinet", cabinet_material, lambda point: scaled_position(point, 0.24),
    )


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 1:
        raise SystemExit(__doc__)
    prepare(Path(args[0]).resolve(strict=True))
