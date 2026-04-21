import { connectDB } from "@/lib/connectDB"
import { services } from "@/lib/services";
import { NextResponse } from "next/server";

export const GET = async () => {
    try {
        const db = await connectDB()
        if (!db) {
            throw new Error("Database connection failed");
        }
        
        const servicesCollection = db.collection('services')
        const allServices = await servicesCollection.find().toArray();
        
        if (allServices.length === 0) {
            // If MongoDB is empty, return the fallback data
            return NextResponse.json({services: services})
        }
        
        return NextResponse.json({services: allServices})
    } catch (error) {
        console.log("API Error:", error);
        // Fallback to local services data if MongoDB fails
        return NextResponse.json({services: services})
    }
}