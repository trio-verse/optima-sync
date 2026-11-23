import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createChannel,
  getChannels,
  updateChannel,
} from "@/actions/ChannelActions/channelActions";
import { Channel } from "@/types";

export function useChannels(orgId: string, enabled = true) {
  const queryClient = useQueryClient();
  const queryKey = ["channels", orgId];
  const channelsQuery = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await getChannels(orgId);
      return res?.success ? res.data || [] : [];
    },
    enabled: enabled && !!orgId,
    staleTime: 5 * 60 * 1000,
  });

  const createMutation = useMutation({
    mutationFn: async (channel: Channel) => {
      const response = await createChannel(channel, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to create channel");
      }
      return response.data;
    },
    onSuccess: (createdChannel: Channel) => {
      queryClient.setQueryData<Channel[]>(queryKey, (oldChannels) => [
        createdChannel,
        ...(oldChannels || []),
      ]);
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (Channel: Channel) => {
      const response = await updateChannel(Channel.id, Channel, orgId);
      if (!response.success) {
        throw new Error(response.message || "Failed to update channel");
      }
      return response.data;
    },
    onSuccess: (updatedChannel: Channel) => {
      queryClient.setQueryData<Channel[]>(queryKey, (oldChannels) => {
        if (!oldChannels) return oldChannels;

        return oldChannels.map((Channel) =>
          Channel.id === updatedChannel.id ? updatedChannel : Channel,
        );
      });
    },

    onError: (error) => {
      console.log(error);
    },
  });

  return {
    channels: channelsQuery.data || [],
    loadingchannels: channelsQuery.isLoading,
    isError: channelsQuery.isError,
    error: channelsQuery.error?.message,
    addChannel: createMutation.mutate,
    isAdding: createMutation.isPending,
    submitted: createMutation.isSuccess,
    updateChannel: updateMutation.mutate,
    isUpdating: updateMutation.isPending,
    updateError: updateMutation.error?.message,
  };
}
