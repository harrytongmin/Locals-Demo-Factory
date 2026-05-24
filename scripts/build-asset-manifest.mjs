const manifest = {
  status: 'placeholder',
  message: 'Asset manifest generation will be implemented after the first recorded scenario.',
  requiredFields: [
    'scenario_id',
    'product_version',
    'recorded_at',
    'knowledge_refs',
    'help_center_url',
    'tutorial_video_url',
    'social_video_urls',
  ],
};

console.log(JSON.stringify(manifest, null, 2));
