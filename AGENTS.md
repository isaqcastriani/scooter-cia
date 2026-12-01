<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
 
- Keep conversion button destinations centralized in `src/lib/site.ts` so every contact button uses the same configured phone number.
- Mount the floating WhatsApp contact on the landing route using the shared conversion URL so it stays consistent with the other contact buttons.
- Keep the optional per-page Clarity ID in `src/lib/site-config.ts` and load its script only when configured so no invented tracking ID is sent.
