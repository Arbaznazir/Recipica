"use client";

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useRecipes } from '@/hooks/use-recipes';
import type { Recipe } from '@/lib/types';
import { suggestEmojis } from '@/ai/flows/emoji-suggestion-for-recipe';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlusCircle, Trash2, Wand2, Loader2, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ingredientSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Ingredient name cannot be empty.'),
  emoji: z.string(),
});

const stepSchema = z.object({
  id: z.string(),
  description: z.string().min(1, 'Step description cannot be empty.'),
});

const recipeFormSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  emoji: z.string(),
  ingredients: z.array(ingredientSchema).min(1, 'At least one ingredient is required.'),
  steps: z.array(stepSchema).min(1, 'At least one step is required.'),
});

type RecipeFormValues = z.infer<typeof recipeFormSchema>;

interface RecipeFormProps {
  initialData?: Recipe;
}

export function RecipeForm({ initialData }: RecipeFormProps) {
  const router = useRouter();
  const { addRecipe, updateRecipe } = useRecipes();
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = useState(false);

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues: initialData || {
      title: '',
      emoji: '🍲',
      ingredients: [{ id: 'i-new-1', name: '', emoji: '🥕' }],
      steps: [{ id: 's-new-1', description: '' }],
    },
  });

  const { fields: ingredientFields, append: appendIngredient, remove: removeIngredient } = useFieldArray({
    control: form.control,
    name: 'ingredients',
  });

  const { fields: stepFields, append: appendStep, remove: removeStep } = useFieldArray({
    control: form.control,
    name: 'steps',
  });
  
  const onSubmit = (data: RecipeFormValues) => {
    if (initialData) {
      updateRecipe({ ...data, id: initialData.id });
      toast({ title: "Success!", description: `"${data.title}" has been updated.` });
    } else {
      addRecipe(data);
      toast({ title: "Success!", description: `"${data.title}" has been created.` });
    }
    router.push('/');
    router.refresh();
  };

  const handleSuggestEmojis = async () => {
    setIsAiLoading(true);
    try {
      const currentValues = form.getValues();
      const input = {
        recipeName: currentValues.title,
        ingredients: currentValues.ingredients.map(i => i.name).filter(Boolean),
      };

      if (!input.recipeName || input.ingredients.length === 0) {
          toast({ variant: 'destructive', title: 'Oops!', description: 'Please enter a recipe title and at least one ingredient name before suggesting emojis.' });
          return;
      }
      
      const result = await suggestEmojis(input);

      form.setValue('emoji', result.recipeEmoji);
      currentValues.ingredients.forEach((ingredient, index) => {
        const suggestedEmoji = result.ingredientEmojis[ingredient.name];
        if (suggestedEmoji) {
          form.setValue(`ingredients.${index}.emoji`, suggestedEmoji);
        }
      });
      toast({ title: "Emojis suggested!", description: "AI has suggested emojis for your recipe." });
    } catch (error) {
      console.error('Error suggesting emojis:', error);
      toast({ variant: 'destructive', title: 'AI Error', description: 'Could not suggest emojis. Please try again.' });
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{initialData ? 'Edit Recipe' : 'Create a New Recipe'}</CardTitle>
              <CardDescription>Fill in the details below to {initialData ? 'update your' : 'add a new'} recipe.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-end gap-2">
                <FormField
                  control={form.control}
                  name="emoji"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Emoji</FormLabel>
                      <FormControl>
                        <Input {...field} className="w-20 h-14 text-4xl text-center p-2" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Recipe Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Spicy Chicken Curry" {...field} className="h-14 text-lg" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="button" variant="outline" onClick={handleSuggestEmojis} disabled={isAiLoading}>
                {isAiLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Suggest Emojis with AI
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Ingredients</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ingredientFields.map((field, index) => (
                <div key={field.id} className="flex items-end gap-2">
                    <FormField
                      control={form.control}
                      name={`ingredients.${index}.emoji`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input {...field} className="w-16 h-12 text-2xl text-center p-2"/>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`ingredients.${index}.name`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input placeholder={`Ingredient ${index + 1}`} {...field} className="h-12"/>
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeIngredient(index)} disabled={ingredientFields.length <= 1}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => appendIngredient({ id: `i-new-${Date.now()}`, name: '', emoji: '🥕' })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Ingredient
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {stepFields.map((field, index) => (
                <div key={field.id} className="flex items-start gap-2">
                  <div className="flex-shrink-0 mt-2 h-8 w-8 bg-muted text-muted-foreground rounded-full flex items-center justify-center font-bold font-headline">{index + 1}</div>
                   <FormField
                      control={form.control}
                      name={`steps.${index}.description`}
                      render={({ field }) => (
                        <FormItem className="flex-1">
                           <FormControl>
                            <Textarea placeholder={`Describe step ${index + 1}`} {...field} />
                          </FormControl>
                           <FormMessage />
                        </FormItem>
                      )}
                    />
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeStep(index)} disabled={stepFields.length <= 1}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
               <Button type="button" variant="outline" size="sm" onClick={() => appendStep({ id: `s-new-${Date.now()}`, description: '' })}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Step
              </Button>
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => router.push('/')}>Cancel</Button>
            <Button type="submit">{initialData ? 'Save Changes' : 'Create Recipe'}</Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
