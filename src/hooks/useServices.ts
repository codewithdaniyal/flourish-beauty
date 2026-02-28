import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';

export function useServices() {
    const supabase = createClient();
    return useQuery({
        queryKey: ['service_categories'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('service_categories')
                .select('*, services(*)')
                .eq('is_active', true)
                .order('display_order');
            if (error) throw error;
            return data;
        }
    });
}
