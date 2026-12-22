## tokenizes: tokens

```
enter:list-unordered[0,78] enter:list-item[0,51] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,10] enter:data[2,10] exit:data[2,10] exit:chunk-text[2,10] enter:chunk-text[13,31] enter:data[13,31] exit:data[13,31] exit:chunk-text[13,31] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:chunk-text[35,50] enter:data[35,50] exit:data[35,50] exit:chunk-text[35,50] exit:list-item[0,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:list-item[52,78] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,55] enter:data[54,55] exit:data[54,55] exit:chunk-text[54,55] enter:chunk-text[58,63] enter:data[58,63] exit:data[58,63] exit:chunk-text[58,63] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:chunk-text[67,72] enter:data[67,72] exit:data[67,72] exit:chunk-text[67,72] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:chunk-text[76,77] enter:data[76,77] exit:data[76,77] exit:chunk-text[76,77] exit:list-item[52,78] exit:list-unordered[0,78] end=78
```

## parses: tree

```
Root[0,78]
  children: List[0,78] spread
    children[0]: ListItem[0,51] spread
      children[0]: Paragraph[2,32]
        children[0]: Text[2,10] value="Run this"
        children[1]: Text[10,11] value="\n"
        children[2]: Text[17,31] value="after wrapping"
      children[1]: Code[35,51] value="npm install\n" indented
    children[1]: ListItem[52,78] spread
      children[0]: Paragraph[54,64]
        children[0]: Text[54,55] value="a"
        children[1]: Text[55,56] value="\n"
        children[2]: Text[62,63] value="b"
      children[1]: Code[67,73] value="c\n" indented
      children[2]: Paragraph[76,78]
        children: Text[76,77] value="d"
```

## prints {"mode":"beautify"}: code

```
- Run this
  after wrapping
  
      npm install

- a
  b
  
      c
  
  d
```

## prints {"mode":"copy"}: code

```
- Run this
      after wrapping

      npm install

- a
      b

      c

  d

```
