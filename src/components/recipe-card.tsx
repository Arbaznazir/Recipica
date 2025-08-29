import Link from 'next/link';
import type { Recipe } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Utensils } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.id}`} className="block">
      <Card className="h-full flex flex-col hover:border-primary/80 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <span className="text-3xl">{recipe.emoji}</span>
            {recipe.title}
          </CardTitle>
          <CardDescription className="flex flex-col gap-2 pt-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Utensils className="h-4 w-4" />
                <span>{recipe.ingredients.length} ingredients</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{recipe.steps.length} steps</span>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
        </CardContent>
        <CardFooter>
          <Button variant="link" className="p-0 h-auto">
            View Recipe
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
