import React from 'react';
import { Book, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Book className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-foreground">Comic Central</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Your premier destination for the latest and greatest comic books. 
              From classic superheroes to indie gems, we have it all.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-muted-foreground hover:text-blue-600 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-blue-600 cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-muted-foreground hover:text-blue-600 cursor-pointer transition-colors" />
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-muted-foreground hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="/products" className="text-muted-foreground hover:text-blue-600 transition-colors">Comics</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-blue-600 transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-blue-600 transition-colors">About Us</a></li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-blue-600 transition-colors">Marvel Comics</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-blue-600 transition-colors">DC Comics</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-blue-600 transition-colors">Independent</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-blue-600 transition-colors">Manga</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">123 Comic Street, City, State 12345</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">info@comiccentral.com</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground">
            &copy; 2025 Comic Central. All rights reserved. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
};