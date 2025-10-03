<script>
    import { Timeline, TimelineItem, Button } from 'flowbite-svelte';    
  </script>
  
  <Timeline>
    <TimelineItem title="🎉 Loom Enters Early Access" date="Reached October 1st, 2025">
      <p class="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">The beginning of the next chapter. Loom has entered early access and is soliciting public feedback and contributions.</p>      
    </TimelineItem>
    <TimelineItem title="Add Polls As First Class System">
      <p class="text-base font-normal text-gray-500 dark:text-gray-400">Let's add a dedicated polling system that can integrate with the underlying Roles & Permissions system.</p>
    </TimelineItem>
    <TimelineItem title="Extend View System To Allow For External Views">
      <p class="text-base font-normal text-gray-500 dark:text-gray-400">Currently Loom only supports Views implemented inside its source code. We want to open this up to allow admins to install 3rd party views.</p>
    </TimelineItem>
    <TimelineItem title="Expand Policy System To Cover Invites">
        <p class="text-base font-normal text-gray-500 dark:text-gray-400">For the MVP invites to an instance are only going to be managed by admins. It's a very simple system with no way to view outstanding invites, revoke codes, check on who used them, etc.

            It also seems unfair that the only way to get to invite someone is to be made admin, especially when currently the only way to become an admin is to be invited into becoming admin in the first place.</p>
    </TimelineItem>
    <TimelineItem title="Allow For File Uploads and Storage">
        <p class="text-base font-normal text-gray-500 dark:text-gray-400">There's no way to upload audio, video, or image files for use with Loom systems. We would like to fix that.</p>
    </TimelineItem>
    <TimelineItem title="Add Metadata system for Entities">
        <p class="text-base font-normal text-gray-500 dark:text-gray-400">To help with tagging data & providing a mechanism for emoji reacts, we want to expand the Entity system to allow users to add Metadata.</p>
    </TimelineItem>
    <TimelineItem title="Integrate mailserver support">
        <p class="text-base font-normal text-gray-500 dark:text-gray-400">Currently Loom makes a gesture towards emails as usernames, but doesn't have any way to support, verify, or take advantage of that. It could be cool to change that.</p>
    </TimelineItem>
  </Timeline>
  
  