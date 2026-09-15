CREATE POLICY "Images boutiques lisibles"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'boutique-images');

CREATE POLICY "Vendeur envoie ses images"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'boutique-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Vendeur modifie ses images"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'boutique-images' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'boutique-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Vendeur supprime ses images"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'boutique-images' AND (storage.foldername(name))[1] = auth.uid()::text);