import fs from "fs";

const FILE_PATH = "./database/items.json";

function loadItems() {
  try {
    if (fs.existsSync(FILE_PATH)) {
      const data = fs.readFileSync(FILE_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error loading items:", err);
  }
  return [];
}

function saveItems(items: any[]) {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2));
  } catch (err) {
    console.error("Error saving items:", err);
  }
}

export async function POST(request: Request) {
  try {
    const { items } = await request.json();
    saveItems(items);
    return new Response("Items saved successfully", { status: 200 });
  } catch (err) {
    console.error("Error in POST /api/fileSystem:", err);
    return new Response("Error saving items", { status: 500 });
  }
}

export async function GET() {
  try {
    const items = loadItems();
    return new Response(JSON.stringify({ items }), { status: 200 });
  } catch (err) {
    console.error("Error in GET /api/fileSystem:", err);
    return new Response("Error loading items", { status: 500 });
  }
}
