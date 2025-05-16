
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
    let messageToLog = "Failed to get recommendation.";
    if (error instanceof Error) {
      messageToLog += ` Error: ${error.message}`;
    } else {
      messageToLog += ` Caught: ${String(error)}`;
    }
    // The first argument is the primary message string for console display.
    // The second 'error' argument allows dev tools (like server console) to inspect the raw object.
    console.error(messageToLog, error);
    recommendationError = error instanceof Error ? error.message : "Could not fetch recommendation.";
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 ease-out">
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
