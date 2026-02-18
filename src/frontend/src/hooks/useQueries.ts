import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { FruitType, UserProfile } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Direct Circle Request Mutation
export function useSubmitDirectCircleRequest() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
      preferredFruit: FruitType;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitDirectCircleRequest(
        data.name,
        data.email,
        data.message,
        data.preferredFruit
      );
    },
  });
}

// Harvest Reservation Mutation
export function useSubmitHarvestReservation() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (data: {
      productType: FruitType;
      quantity: bigint;
      contactInfo: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitHarvestReservation(
        data.productType,
        data.quantity,
        data.contactInfo
      );
    },
  });
}
