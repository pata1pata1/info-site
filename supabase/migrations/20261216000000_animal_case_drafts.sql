-- 報道見出しに基づく確認用の下書き。既存記事は変更しない。
do $$
declare cid uuid;
begin
  insert into public.cases(category,slug,title,region,animal_type,case_status,summary,reported_on,status_note,current_status,content_updated_on,publish_status,legal_progress)
  values ('animal-abuse','news-2026-kimotsuki-cats','国道に猫6匹を置き去りにした疑いで男性を書類送検','鹿児島県肝付町','猫','書類送検','鹿児島県肝付町で猫6匹を国道に置き去りにした疑いで男性が書類送検されたと報じられました。','2026-12-05','書類送検は有罪の確定を意味しません。','2026年12月11日付の報道見出しで書類送検を確認しました。その後の処分は確認できていません。','2026-12-16','draft',array['書類送検（報道）']) on conflict (category,slug) do nothing returning id into cid;
  if cid is null then return; end if;
  insert into public.case_sources(case_id,key,publisher,title,url,published_on,sort_order) values (cid,'s1','FNNプライムオンライン','【映像】猫6匹遺棄の瞬間か カメラが一部始終を撮影 映像の人物を動物愛護法違反の疑いで刑事告発 鹿児島・肝付町','https://news.google.com/rss/articles/CBMiTkFVX3lxTE15am9abmJyWFM2b2pVTmNnZ3hCZUZpRVhYcExQNHFzd1dPbEp6V2FOSEpyb2hQd1VvdVJqTDZmdmZlWXZqdWwxblN0ajBMZw?oc=5','2026-12-05',0);
  insert into public.case_timeline_events(case_id,event_date,title,source_keys,sort_order) values (cid,'2026-12-05','猫6匹の遺棄をめぐる刑事告発を報道',array['s1'],0);
  insert into public.case_facts(case_id,body,source_keys,sort_order) values (cid,'FNNは猫6匹の遺棄をめぐる刑事告発を報じました。',array['s1'],0);
  insert into public.case_sources(case_id,key,publisher,title,url,published_on,sort_order) values (cid,'s2','TBS NEWS DIG','国道にネコ6匹を置き去り…男性1人を動物愛護法違反の疑いで書類送検 保護団体が設置した防犯カメラが一部始終を撮影','https://news.google.com/rss/articles/CBMiYEFVX3lxTE5SM0xQam1VSEJzTUs1ZlBnSWZ0TVM0SFRuWFE4czAtM01NemppYjBKT0pFMEpMMllXbXloU3N3OWJjZk54WlRxTmM1N1hwTVlfWFR5N3JHUFRmUU02WmYzVg?oc=5','2026-12-08',1);
  insert into public.case_timeline_events(case_id,event_date,title,source_keys,sort_order) values (cid,'2026-12-08','国道に猫6匹を置き去りにしたとして男性が動物愛護法違反の疑いで書類送検されたと報道',array['s2'],1);
  insert into public.case_facts(case_id,body,source_keys,sort_order) values (cid,'TBS NEWS DIGは男性が動物愛護法違反の疑いで書類送検されたと報じました。',array['s2'],1);
  insert into public.case_sources(case_id,key,publisher,title,url,published_on,sort_order) values (cid,'s3','テレ朝NEWS','道路にネコ6匹置き去り 男性を書類送検 動物愛護法違反で保護団体が告発 鹿児島','https://news.google.com/rss/articles/CBMickFVX3lxTFBhMk80UVpRM1lneTNETmluNzhWMndKbWc2QU9Uak9MNFFFTGhvTlFfak5kZzM4U1V0b09ybUFsRWlqdllZNXVOLTFoV2hYNjVjbVI5TldGX1hLTm0zeVJrVHBEMDYtMl83TVlNTHVfcjZIZw?oc=5','2026-12-11',2);
  insert into public.case_timeline_events(case_id,event_date,title,source_keys,sort_order) values (cid,'2026-12-11','テレビ朝日も保護団体の告発と男性の書類送検を報道',array['s3'],2);
  insert into public.case_facts(case_id,body,source_keys,sort_order) values (cid,'テレビ朝日は保護団体の告発と男性の書類送検を報じました。',array['s3'],2);
end;
$$;
do $$
declare cid uuid;
begin
  insert into public.cases(category,slug,title,region,animal_type,case_status,summary,reported_on,status_note,current_status,content_updated_on,publish_status,legal_progress)
  values ('animal-abuse','news-2026-fuji-toy-poodle','砂浜に飼い犬を埋めた疑いで飼い主を逮捕','静岡県富士市','犬（トイプードル）','逮捕','静岡県富士市で飼い犬のトイプードルを砂浜に埋めた疑いで飼い主が逮捕されたと報じられました。飼い主は犬が死んでいると思ったと説明し、容疑を否認しています。','2026-12-02','逮捕は有罪の確定を意味しません。','2026年12月03日付の報道見出しで逮捕を確認しました。その後の処分は確認できていません。','2026-12-16','draft',array['逮捕（報道）']) on conflict (category,slug) do nothing returning id into cid;
  if cid is null then return; end if;
  insert into public.case_sources(case_id,key,publisher,title,url,published_on,sort_order) values (cid,'s1','静岡朝日テレビ（Yahoo!ニュース）','砂浜から鳴き声…首まで埋まったトイプードルが 飼い主の61歳の男を逮捕 「死んでいると思って埋葬した」容疑を否認 静岡・富士市（静岡朝日テレビ）','https://news.google.com/rss/articles/CBMif0FVX3lxTE9JOXI2anJ0M0NMTXlwb1Q0NEl2Y2ZWZXByUEJBaVNScGZDODQyYWhWSDFzU2dhXzhjc1pQTWRDWHZndU16R3VXSll6TmJxWEdVWVF0UUVDcklOZ2tudnJob0l5dThPdUtuTm5sNm1JX2dkdENmVXVrMlNzQjFsTlk?oc=5','2026-12-02',0);
  insert into public.case_timeline_events(case_id,event_date,title,source_keys,sort_order) values (cid,'2026-12-02','砂浜にトイプードルを埋めた疑いで飼い主が逮捕されたと報道。飼い主は犬が死んでいると思ったと説明し、容疑を否認',array['s1'],0);
  insert into public.case_facts(case_id,body,source_keys,sort_order) values (cid,'静岡朝日テレビによると、飼い主は犬が死んでいると思ったと説明し、容疑を否認しています。',array['s1'],0);
  insert into public.case_sources(case_id,key,publisher,title,url,published_on,sort_order) values (cid,'s2','FNNプライムオンライン','トイプードルを砂浜に生き埋めか 鳴き声で通行人が気付く「首から上だけ出ている状態」 飼い主の男「死んでいると思って埋葬した」 動物愛護法違反の疑いで逮捕 静岡・富士市','https://news.google.com/rss/articles/CBMiTkFVX3lxTE1US3M4OXBJamt0dFR6TjFOVWUtYTJYZlR6OGM5azZ0M3U3cmZGdFExYXZYdUZQcGxVWFA5YmxsZjF5My1jR1FPRnVZWmlsQQ?oc=5','2026-12-03',1);
  insert into public.case_timeline_events(case_id,event_date,title,source_keys,sort_order) values (cid,'2026-12-03','通行人が犬の鳴き声に気付いたと報道',array['s2'],1);
  insert into public.case_facts(case_id,body,source_keys,sort_order) values (cid,'FNNによると、通行人が犬の鳴き声に気付きました。',array['s2'],1);
end;
$$;
