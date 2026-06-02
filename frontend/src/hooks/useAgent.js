import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { runAgent, fetchRequests, fetchRequest, updateStatus } from '../api/client'

export function useRunAgent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => runAgent(data).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['requests'] }),
  })
}

export function useRequests(status) {
  return useQuery({
    queryKey: ['requests', status],
    queryFn: () => fetchRequests(status).then((r) => r.data),
    refetchInterval: 15000,
  })
}

export function useRequest(id) {
  return useQuery({
    queryKey: ['request', id],
    queryFn: () => fetchRequest(id).then((r) => r.data),
    enabled: !!id,
  })
}

export function useUpdateStatus() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }) => updateStatus(id, status).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['requests'] })
      qc.invalidateQueries({ queryKey: ['request'] })
    },
  })
}
