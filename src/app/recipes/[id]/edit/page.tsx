"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useRecipes } from '@/hooks/use-recipes';
import type { Recipe } from '@/lib/types';
import { RecipeForm } from '@/components/recipe-form';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EditRecipePage() {
  const params = useParams();
  const { getRecipeById } = useRecipes();
  const [recipe, setRecipe] = useState<Recipe | null | undefined>(undefined);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (id) {
      const foundRecipe = getRecipeById(id);
      setRecipe(foundRecipe);
    }
  }, [id, getRecipeById]);

  if (recipe === undefined) {
    return <EditRecipePageSkeleton />;
  }

  if (recipe === null) {
    return (
      <div className="container py-8 text-center">
        <h1 className="font-headline text-4xl mb-4">Recipe Not Found</h1>
        <p className="text-muted-foreground mb-4">We couldn't find the recipe you want to edit.</p>
        <Button asChild>
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Recipes</Link>
        </Button>
      </div>
    );
  }

  return <RecipeForm initialData={recipe} />;
}


function EditRecipePageSkeleton() {
    return (
        <div className="container py-8 max-w-4xl mx-auto">
            <Skeleton className="h-8 w-24 mb-4" />
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <Skeleton className="h-8 w-1/3" />
                        <Skeleton className="h-4 w-2/3" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex gap-2">
                            <Skeleton className="w-20 h-14" />
                            <Skeleton className="flex-1 h-14" />
                        </div>
                        <Skeleton className="h-10 w-48" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader><Skeleton className="h-8 w-1/4" /></CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><Skeleton className="h-8 w-1/4" /></CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-20 w-full" />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
