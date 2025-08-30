import React, { useState, useEffect } from "react";
import { Product } from "@/entities/Product";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Shield, 
  Award, 
  Users, 
  Clock,
  ChevronRight,
  Star,
  Phone,
  Mail,
  MapPin,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import FeaturedProducts from "../components/home/FeaturedProducts";
import ServicesSection from "../components/home/ServicesSection";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const products = await Product.filter({ is_featured: true }, '-created_date', 6);
      setFeaturedProducts(products);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <HeroSection />
      <AboutSection />
      <FeaturedProducts products={featuredProducts} loading={loading} />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}