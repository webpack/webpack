## tokenizes: tokens

```
enter:list-unordered[0,24] enter:list-item[0,24] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:chunk-text[14,23] enter:data[14,23] exit:data[14,23] exit:chunk-text[14,23] exit:list-item[0,24] exit:list-unordered[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:thematic-break[25,29] exit:thematic-break[25,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:list-unordered[30,50] enter:list-item[30,50] enter:list-item-prefix[30,31] enter:list-item-marker[30,31] exit:list-item-marker[30,31] exit:list-item-prefix[30,31] enter:chunk-text[32,43] enter:data[32,43] exit:data[32,43] exit:chunk-text[32,43] enter:chunk-text[46,49] enter:data[46,49] exit:data[46,49] exit:chunk-text[46,49] exit:list-item[30,50] exit:list-unordered[30,50] end=50
```

## parses: tree

```
Root[0,50]
  children[0]: List[0,24]
    children: ListItem[0,24]
      children: Paragraph[2,24]
        children[0]: Text[2,11] value="[x] a | b"
        children[1]: Text[11,12] value="\n"
        children[2]: Text[14,23] value="--- | ---"
  children[1]: ThematicBreak[25,29]
  children[2]: List[30,50]
    children: ListItem[30,50]
      children: Heading[32,50] value=2 setext
        children: Text[32,43] value="[ ] heading"
```

## prints {"mode":"beautify"}: code

```
- [x] a | b
  --- | ---

***

- [ ] heading
  ---
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,50]
  children[0]: List[0,24]
    children: ListItem[0,24]
      children: Table[2,24] value=","
        children: TableRow[2,12]
          children[0]: TableCell[2,7]
            children: Text[2,7] value="[x] a"
          children[1]: TableCell[10,11]
            children: Text[10,11] value="b"
  children[1]: ThematicBreak[25,29]
  children[2]: List[30,50]
    children: ListItem[30,50]
      children: Heading[32,50] value=2 setext
        children: Text[32,43] value="[ ] heading"
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
- | [x] a | b |
  | --- | --- |

***

- [ ] heading
  ---
```

## prints {"mode":"copy"}: code

```
- [x] a | b
  --- | ---

***

- [ ] heading
  ---

```
