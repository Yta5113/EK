import neo4j from "neo4j-driver";

const driver = neo4j.driver(
  import.meta.env.VITE_NEO4J_URI,
  neo4j.auth.basic(
    import.meta.env.VITE_NEO4J_USERNAME,
    import.meta.env.VITE_NEO4J_PASSWORD
  )
);

export const searchEmiratesAirports = async ({
  fieldName,
  searchText,
  originIata,
}) => {
  console.log("Airport search started:", {
    fieldName,
    searchText,
    originIata,
    uri: import.meta.env.VITE_NEO4J_URI,
    database: import.meta.env.VITE_NEO4J_DATABASE,
  });

  if (!searchText || searchText.trim().length < 1) {
    return [];
  }

  const cleanSearchText = searchText.trim().toLowerCase();
  const cleanOriginIata = originIata ? originIata.trim().toUpperCase() : "";

  const session = driver.session({
    database: import.meta.env.VITE_NEO4J_DATABASE || "neo4j",
  });

  const departureQuery = `
    MATCH (airport:Airport)-[r:ROUTE_TO]->(:Airport)
    WHERE r.airline = "EK" OR r.airlineID = "2183"
    WITH DISTINCT airport
    WHERE
      toLower(coalesce(airport.iata, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.name, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.city, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.country, "")) CONTAINS $searchText
    RETURN
      coalesce(airport.iata, "") AS iata,
      coalesce(airport.name, "") AS name,
      coalesce(airport.city, "") AS city,
      coalesce(airport.country, "") AS country
    ORDER BY city
    LIMIT 20
  `;

  const destinationQuery = `
    MATCH (origin:Airport)-[r:ROUTE_TO]->(airport:Airport)
    WHERE (r.airline = "EK" OR r.airlineID = "2183")
      AND toUpper(coalesce(origin.iata, "")) = $originIata
    WITH DISTINCT airport
    WHERE
      toLower(coalesce(airport.iata, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.name, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.city, "")) CONTAINS $searchText OR
      toLower(coalesce(airport.country, "")) CONTAINS $searchText
    RETURN
      coalesce(airport.iata, "") AS iata,
      coalesce(airport.name, "") AS name,
      coalesce(airport.city, "") AS city,
      coalesce(airport.country, "") AS country
    ORDER BY city
    LIMIT 20
  `;

  const query = fieldName === "destination" ? destinationQuery : departureQuery;

  try {
    const result = await session.run(query, {
      searchText: cleanSearchText,
      originIata: cleanOriginIata,
    });

    const airports = result.records.map((record) => ({
      iata: record.get("iata"),
      name: record.get("name"),
      city: record.get("city"),
      country: record.get("country"),
    }));

    console.log("Airport search results:", airports);

    return airports;
  } catch (error) {
    console.error("Neo4j Emirates airport search failed:", error);
    return [];
  } finally {
    await session.close();
  }
};