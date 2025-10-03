import React from "react";
import { useParams, Link } from "react-router-dom";
import { comics } from "../data/comics";
import { useCart } from "../contexts/CartContext";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  Truck,
  Shield,
} from "lucide-react";

export const ComicDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const comic = comics.find(
    (c) => c.id === parseInt(id || "0"),
  );

  if (!comic) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">
            Comic Not Found
          </h1>
          <Link to="/products">
            <Button>Back to Comics</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(comic);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/products"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Comics
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Comic Image */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={comic.image}
                alt={comic.title}
                className="w-full h-auto rounded-lg shadow-lg max-w-md mx-auto"
              />
            </div>
          </div>

          {/* Comic Details */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-3 bg-blue-600 hover:bg-blue-700">
                {comic.publisher}
              </Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {comic.title}
              </h1>
              <p className="text-lg text-gray-600 mb-4">
                {comic.author} • {comic.issue}
              </p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-current"
                    />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">
                  (4.8 out of 5)
                </span>
              </div>

              <div className="text-3xl font-bold text-green-600 mb-6">
                ${comic.price}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-3">
                Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {comic.description}
              </p>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="w-full"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart - ${comic.price}
              </Button>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Truck className="h-4 w-4 mr-2" />
                  Free shipping over $50
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Shield className="h-4 w-4 mr-2" />
                  Mint condition guaranteed
                </div>
              </div>
            </div>

            {/* Product Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">
                  Product Details
                </h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">
                      Publisher:
                    </dt>
                    <dd className="font-medium">
                      {comic.publisher}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Author:</dt>
                    <dd className="font-medium">
                      {comic.author}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Issue:</dt>
                    <dd className="font-medium">
                      {comic.issue}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">
                      Condition:
                    </dt>
                    <dd className="font-medium">Mint</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Format:</dt>
                    <dd className="font-medium">
                      Physical Comic
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Comics */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">
            You Might Also Like
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {comics
              .filter(
                (c) =>
                  c.id !== comic.id &&
                  c.publisher === comic.publisher,
              )
              .slice(0, 4)
              .map((relatedComic) => (
                <Link
                  key={relatedComic.id}
                  to={`/comic/${relatedComic.id}`}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <img
                        src={relatedComic.image}
                        alt={relatedComic.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold mb-1">
                          {relatedComic.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {relatedComic.author}
                        </p>
                        <p className="font-bold text-green-600">
                          ${relatedComic.price}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};