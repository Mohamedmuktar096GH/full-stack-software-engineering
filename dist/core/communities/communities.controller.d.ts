import { CommunitiesService } from './communities.service';
import type { Community } from './community.interface';
export declare class CommunitiesController {
    private readonly communitiesService;
    constructor(communitiesService: CommunitiesService);
    findAll(search?: string): Community[];
    findOne(id: string): Community;
    create(body: {
        name: string;
        description: string;
        type: string;
    }): Community;
}
