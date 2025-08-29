"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { useRecipes } from '@/hooks/use-recipes';
import type { Recipe } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Edit, Trash2, ArrowLeft, ChefHat, CheckSquare } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function RecipePage() {
  const router = useRouter();
  const params = useParams();
  const { getRecipeById, deleteRecipe } = useRecipes();
  const [recipe, setRecipe] = useState<Recipe | null | undefined>(undefined);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (id) {
      const foundRecipe = getRecipeById(id);
      setRecipe(foundRecipe);
    }
  }, [id, getRecipeById]);

  if (recipe === undefined) {
    return <RecipePageSkeleton />;
  }

  if (recipe === null) {
    return (
      <div className="container py-8 text-center">
        <h1 className="font-headline text-4xl mb-4">Recipe Not Found</h1>
        <p className="text-muted-foreground mb-4">We couldn't find the recipe you're looking for.</p>
        <Button asChild>
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Recipes</Link>
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    deleteRecipe(recipe.id);
    router.push('/');
    router.refresh();
  };

  return (
    <div className="container py-8 max-w-4xl mx-auto">
       <Button variant="ghost" className="mb-4" asChild>
          <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/> All Recipes</Link>
       </Button>
      <Card className="overflow-hidden">
        <CardHeader className="p-0">
            <div className="bg-muted p-8">
                 <h1 className="font-headline text-5xl font-bold flex items-center gap-4">
                    <span className="text-6xl">{recipe.emoji}</span>
                    {recipe.title}
                </h1>
            </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex justify-end gap-2 mb-6">
            <Button variant="outline" asChild>
              <Link href={`/recipes/${recipe.id}/edit`}><Edit className="mr-2 h-4 w-4"/> Edit</Link>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive"><Trash2 className="mr-2 h-4 w-4"/> Delete</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete the recipe for "{recipe.title}".
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="font-headline text-2xl font-semibold flex items-center gap-2 mb-4"><ChefHat className="h-6 w-6 text-primary"/> Ingredients</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map(ingredient => (
                  <li key={ingredient.id} className="flex items-center gap-3">
                    <span className="text-xl">{ingredient.emoji}</span>
                    <span>{ingredient.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2">
              <h2 className="font-headline text-2xl font-semibold flex items-center gap-2 mb-4"><CheckSquare className="h-6 w-6 text-primary"/> Steps</h2>
              <ol className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <li key={step.id} className="flex gap-4">
                    <div className="flex-shrink-0 h-8 w-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold font-headline">{index + 1}</div>
                    <p className="pt-1">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RecipePageSkeleton() {
    return (
        <div className="container py-8 max-w-4xl mx-auto">
            <Skeleton className="h-8 w-32 mb-4" />
            <Card className="overflow-hidden">
                <CardHeader className="p-0">
                    <Skeleton className="h-48 w-full" />
                </CardHeader>
                <CardContent className="p-6">
                    <div className="flex justify-end gap-2 mb-6">
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-24" />
                    </div>
                     <div className="grid md:grid-cols-3 gap-8">
                        <div className="md:col-span-1 space-y-4">
                            <Skeleton className="h-8 w-40 mb-4" />
                            <Skeleton className="h-6 w-full" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-6 w-full" />
                        </div>
                        <div className="md:col-span-2 space-y-4">
                            <Skeleton className="h-8 w-32 mb-4" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
