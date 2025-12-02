## menus  
***To test, run `npm run dev`***  
A package defining three types of menus, both of which accept children (buttons and everything else):  
1. OptionsMenu - appears at the top left of the window; height adjusts with content
2. PopupMenu - pops up in the middle of the screen.
3. ContextualMenu - pops up attached to a reference component or at specified coordinates.

Both of these menus accept isVisible parameter for determining whether or not the menu should be rendered. This **isVisible prop should be used intead of conditionally rendering the menus** because conditionally rendering the menus might remove the style block for the package during cleanup when the menu gets unmounted, hence leaving the remaining menus 'naked'. The menus are as follow:

* OptionsMenu
```jsx
<OptionsMenu style? = {{ backgroundColor?: string, border?: string, borderRadius?: string, padding?: string }} />)
```

* PopupMenu
```jsx
<PopupMenu isVisible = {boolean} closeMenu = {() => void}, style? = {{ backgroundColor?: string, border?: string, borderRadius?: string, padding?: string }} />
```

* ContextualMenu props type
```typescript
type Style = {
  border?: string,
  backgroundColor?: string,
  padding?: string
}
type ContextualMenuProps = PropsWithChildren<
  {isVisible: boolean} & ({
    style: Style & { top: string | number, left: string | number },
    anchorRef?: RefObject<HTMLElement | null>
  } | {
    anchorRef: RefObject<HTMLElement | null>,
    style?: Style
  })
>
```