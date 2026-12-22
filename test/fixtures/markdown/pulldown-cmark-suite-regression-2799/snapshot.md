## tokenizes: tokens

```
enter:list-unordered[0,76] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,17] enter:data[2,17] exit:data[2,17] exit:chunk-text[2,17] exit:list-item[0,18] enter:list-item[18,36] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,35] enter:data[20,35] exit:data[20,35] exit:chunk-text[20,35] exit:list-item[18,36] enter:list-item[36,56] enter:list-item-prefix[36,37] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[36,37] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] enter:list-unordered[44,56] enter:list-item[44,56] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,55] enter:data[46,55] exit:data[46,55] exit:chunk-text[46,55] exit:list-item[44,56] exit:list-unordered[44,56] exit:list-item[36,56] enter:list-item[56,76] enter:list-item-prefix[56,57] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[56,57] enter:chunk-text[58,61] enter:data[58,61] exit:data[58,61] exit:chunk-text[58,61] enter:chunk-text[64,75] enter:data[64,75] exit:data[64,75] exit:chunk-text[64,75] exit:list-item[56,76] exit:list-unordered[0,76] end=76
```

## parses: tree

```
Root[0,76]
  children: List[0,76]
    children[0]: ListItem[0,18]
      children: Paragraph[2,18]
        children: Text[2,17] value="[x] * some text"
    children[1]: ListItem[18,36]
      children: Paragraph[20,36]
        children: Text[20,35] value="[ ] > some text"
    children[2]: ListItem[36,56]
      children[0]: Paragraph[38,42]
        children: Text[38,41] value="[x]"
      children[1]: List[44,56]
        children: ListItem[44,56]
          children: Paragraph[46,56]
            children: Text[46,55] value="some text"
    children[3]: ListItem[56,76]
      children[0]: Paragraph[58,62]
        children: Text[58,61] value="[ ]"
      children[1]: Blockquote[64,76]
        children: Paragraph[66,76]
          children: Text[66,75] value="some text"
```

## prints {"mode":"beautify"}: code

```
- [x] * some text
- [ ] > some text
- [x]
  * some text
- [ ]
  > some text
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
- [x] \* some text
- [ ] \> some text
- [x]
  * some text
- [ ]
  > some text
```

## prints {"mode":"copy"}: code

```
- [x] * some text
- [ ] > some text
- [x]
  * some text
- [ ]
  > some text

```
