import fs from "fs";

const FILE_PATH = "./database/domains.json";

function loadDomains() {
  try {
    if (fs.existsSync(FILE_PATH)) {
      const data = fs.readFileSync(FILE_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error loading domains:", err);
  }
  return [];
}

function saveDomains(domains: any[]) {
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(domains, null, 2));
  } catch (err) {
    console.error("Error saving domains:", err);
  }
}

export async function POST(request: Request) {
  try {
    const { domains } = await request.json();
    saveDomains(domains);
    return new Response("Domains saved successfully", { status: 200 });
  } catch (err) {
    console.error("Error in POST /api/fileSystem/domains:", err);
    return new Response("Error saving domains", { status: 500 });
  }
}

export async function GET() {
  try {
    const domains = loadDomains();
    return new Response(JSON.stringify({ domains }), { status: 200 });
  } catch (err) {
    console.error("Error in GET /api/fileSystem/domains:", err);
    return new Response("Error loading domains", { status: 500 });
  }
}
