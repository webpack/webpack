## tokenizes: tokens

```
enter:list-unordered[0,29] enter:list-item[0,16] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] exit:list-item[0,16] enter:list-item[16,29] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,28] enter:data[18,28] exit:data[18,28] exit:chunk-text[18,28] exit:list-item[16,29] exit:list-unordered[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: List[0,29]
    children[0]: ListItem[0,16]
      children: Paragraph[2,16]
        children: Text[2,15] value="[ ] # heading"
    children[1]: ListItem[16,29]
      children: Paragraph[18,29]
        children: Text[18,28] value="[x]    foo"
```

## prints {"mode":"beautify"}: code

```
- [ ] # heading
- [x]    foo
```

## prints {"mode":"copy"}: code

```
- [ ] # heading
- [x]    foo

```
