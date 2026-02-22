import * as turf from "@turf/turf";
import fs from "fs";

const data = JSON.parse(fs.readFileSync("./data/geojson/green-belt.geojson", "utf-8"));
const feature = data.features[0];

const bbox = [-0.15, 51.49, -0.1, 51.52];
const bboxPolygon = turf.bboxPolygon(bbox);

try {
  console.log("Feature type:", feature.type);
  console.log("Geometry type:", feature.geometry.type);
  const featureGeometry = turf.feature(feature.geometry);
  const result = turf.booleanIntersects(bboxPolygon, featureGeometry);
  console.log("Result:", result);
} catch (err: any) {
  console.log("Error:", err.message);
}
