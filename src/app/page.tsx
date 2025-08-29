"use client";

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { useRecipes } from '@/hooks/use-recipes';
import { Button } from '@/components/ui/button';
import { RecipeCard } from '@/components/recipe-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const { recipes } = useRecipes();

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-headline text-4xl font-bold">Your Recipes</h1>
        <Button asChild>
          <Link href="/recipes/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Recipe
          </Link>
        </Button>
      </div>

      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
           <CardHeader>
            <CardTitle className="font-headline text-2xl">No Recipes Yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">It looks like you haven't added any recipes. Get started by creating one!</p>
            <Button asChild>
              <Link href="/recipes/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Your First Recipe
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
