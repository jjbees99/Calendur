export type RSVPStatus='pending'|'accepted'|'declined';
export type User={id:string;name:string;colour:string};
export type RSVP={userId:string;status:RSVPStatus};
export type EventItem={id:string;title:string;description?:string;location?:string;start:string;end:string;creatorId:string;inviteeIds:string[];rsvps:RSVP[];createdAt:string;updatedAt?:string};
export type AppData={users:User[];events:EventItem[];currentUserId:string|null;hiddenUserIds:string[]};
