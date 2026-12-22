## tokenizes: tokens

```
enter:list-unordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:list-item[0,13] exit:list-unordered[0,13] enter:paragraph[13,21] enter:chunk-text[13,20] enter:data[13,20] exit:data[13,20] exit:chunk-text[13,20] exit:paragraph[13,21] end=21
```

## parses: tree

```
Root[0,21]
  children: List[0,21]
    children: ListItem[0,21] spread
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="aaa"
      children[1]: Paragraph[9,21]
        children[0]: Text[9,12] value="Foo"
        children[1]: Text[12,13] value="\n"
        children[2]: Text[13,20] value="\\t\\t---"
```

## prints {"mode":"beautify"}: code

```
- aaa
  
  Foo
  \t\t---
```

## prints {"mode":"copy"}: code

```
- aaa

  Foo
\t\t---

```
