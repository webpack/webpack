## tokenizes: tokens

```
enter:list-unordered[0,41] enter:list-item[0,36] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[7,12] enter:data[7,12] exit:data[7,12] exit:chunk-text[7,12] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:list-unordered[16,26] enter:list-item[16,20] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] exit:list-item[16,20] enter:list-item[22,26] enter:list-item-prefix[22,23] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[22,23] enter:chunk-text[24,25] enter:data[24,25] exit:data[24,25] exit:chunk-text[24,25] exit:list-item[22,26] exit:list-unordered[16,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:chunk-text[29,35] enter:data[29,35] exit:data[29,35] exit:chunk-text[29,35] exit:list-item[0,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:list-item[37,41] enter:list-item-prefix[37,38] enter:list-item-marker[37,38] exit:list-item-marker[37,38] exit:list-item-prefix[37,38] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] exit:list-item[37,41] exit:list-unordered[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children: List[0,41] spread
    children[0]: ListItem[0,36] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[7,13] value="<div>\n"
      children[2]: List[16,26]
        children[0]: ListItem[16,20]
          children: Paragraph[18,20]
            children: Text[18,19] value="b"
        children[1]: ListItem[22,26]
          children: Paragraph[24,26]
            children: Text[24,25] value="c"
      children[3]: Html[29,36] value="</div>\n"
    children[1]: ListItem[37,41]
      children: Paragraph[39,41]
        children: Text[39,40] value="d"
```

## prints {"mode":"beautify"}: code

```
- a
  
  <div>
  
  - b
  - c
  
  </div>

- d

```

## prints {"mode":"copy"}: code

```
- a

  <div>

  - b
  - c

  </div>

- d

```
