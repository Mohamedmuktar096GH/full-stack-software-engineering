import { Community } from './community.interface';
export declare class CommunitiesService {
    private communities;
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(data: {
        name: string;
        description: string;
        type: string;
    }): Community;
}
