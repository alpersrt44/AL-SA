import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Card, CardContent } from './ui/card';

const CategoryCard = ({ category }) => {
  const IconComponent = Icons[category.icon] || Icons.Package;

  return (
    <Link to={`/category/${category.slug}`}>
      <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer border-2 hover:border-[#002C5F]">
        <CardContent className="p-6 flex flex-col items-center text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
            style={{ backgroundColor: `${category.color}20` }}
          >
            <IconComponent className="w-8 h-8" style={{ color: category.color }} />
          </div>
          <h3 className="font-semibold text-gray-900">{category.name}</h3>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
