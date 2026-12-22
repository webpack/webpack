## tokenizes: tokens

```
enter:list-unordered[0,61] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:chunk-text[11,16] enter:data[11,16] exit:data[11,16] exit:chunk-text[11,16] exit:list-item[0,17] enter:list-item[17,36] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,24] enter:data[19,24] exit:data[19,24] exit:chunk-text[19,24] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:chunk-text[28,35] enter:data[28,30] exit:data[28,30] enter:data[30,35] exit:data[30,35] exit:chunk-text[28,35] exit:list-item[17,36] enter:list-item[36,61] enter:list-item-prefix[36,37] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[36,37] enter:chunk-text[38,43] enter:data[38,43] exit:data[38,43] exit:chunk-text[38,43] enter:list-unordered[46,61] enter:list-item[46,61] enter:list-item-prefix[46,47] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[46,47] enter:chunk-text[48,49] enter:data[48,49] exit:data[48,49] exit:chunk-text[48,49] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:chunk-text[55,60] enter:data[55,60] exit:data[55,60] exit:chunk-text[55,60] exit:list-item[46,61] exit:list-unordered[46,61] exit:list-item[36,61] exit:list-unordered[0,61] end=61
```

## parses: tree

```
Root[0,61]
  children: List[0,61]
    children[0]: ListItem[0,17] spread
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="[ ] a"
      children[1]: Paragraph[11,17]
        children: Text[11,16] value="[ ] b"
    children[1]: ListItem[17,36] spread
      children[0]: Paragraph[19,25]
        children: Text[19,24] value="[x] c"
      children[1]: Blockquote[28,36]
        children: Paragraph[30,36]
          children: Text[30,35] value="[ ] d"
    children[2]: ListItem[36,61]
      children[0]: Paragraph[38,44]
        children: Text[38,43] value="[ ] e"
      children[1]: List[46,61]
        children: ListItem[46,61] spread
          children[0]: Paragraph[48,50]
            children: Text[48,49] value="f"
          children[1]: Paragraph[55,61]
            children: Text[55,60] value="[x] g"
```

## prints {"mode":"beautify"}: code

```
- [ ] a
  
  [ ] b
- [x] c
  
  > [ ] d
- [ ] e
  - f
    
    [x] g
```

## prints {"mode":"copy"}: code

```
- [ ] a

  [ ] b
- [x] c

  > [ ] d
- [ ] e
  - f

    [x] g

```
