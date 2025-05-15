
import { recommendNextModule, type RecommendNextModuleInput } from '@/ai/flows/recommend-next-module';
import { DEFAULT_MOCK_USER_ID } from '@/lib/config';
import { getMockUser, getAllModules } from '@/lib/data';
import StreakCounter from '@/components/dashboard/StreakCounter';
import RecommendationsClient from '@/components/dashboard/RecommendationsClient';
import ActiveCourses from '@/components/dashboard/ActiveCourses';
import { Separator } from '@/components/ui/separator';

export default async function DashboardPage() {
  const user = getMockUser(DEFAULT_MOCK_USER_ID);
  const allModules = getAllModules();

  let recommendation = null;
  let recommendationError = null;

  try {
    const availableModuleIds = allModules
      .map(m => m.id)
      .filter(id => !user.completedModules.includes(id));

    if (availableModuleIds.length > 0) {
      const input: RecommendNextModuleInput = {
        learnerId: user.id,
        completedModuleIds: user.completedModules,
        performanceData: user.performanceData,
        availableModuleIds: availableModuleIds,
      };
      recommendation = await recommendNextModule(input);
    } else {
      recommendation = { moduleId: '', reason: "You've completed all available modules! Great job!" };
    }
  } catch (error) {
    console.error("Failed to get recommendation. Error: %o", error);
    recommendationError = error instanceof Error ? error.message : "Could not fetch recommendation.";
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <StreakCounter />
        </div>
        <div className="lg:col-span-2">
         <RecommendationsClient initialRecommendation={recommendation} error={recommendationError} />
        </div>
      </div>
      
      <Separator />

      <ActiveCourses />

    </div>
  );
}

