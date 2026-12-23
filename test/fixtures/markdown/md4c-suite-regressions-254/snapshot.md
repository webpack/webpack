## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,13] enter:data[6,13] exit:data[6,13] exit:chunk-text[6,13] exit:list-item[0,14] exit:list-unordered[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: List[0,14]
    children: ListItem[0,14]
      children: Paragraph[2,14]
        children[0]: Text[2,5] value="x|x"
        children[1]: Text[5,6] value="\n"
        children[2]: Text[6,13] value="---|---"
```

## prints {"mode":"beautify"}: code

```
* x|x
  ---|---
```

## prints {"mode":"copy"}: code

```
* x|x
---|---

```
