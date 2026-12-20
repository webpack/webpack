## tokenizes: tokens

```
enter:list-unordered[0,194] enter:list-item[0,97] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,96] enter:data[2,96] exit:data[2,96] exit:chunk-text[2,96] exit:list-item[0,97] enter:list-item[97,194] enter:list-item-prefix[97,98] enter:list-item-marker[97,98] exit:list-item-marker[97,98] exit:list-item-prefix[97,98] enter:chunk-text[99,193] enter:data[99,193] exit:data[99,193] exit:chunk-text[99,193] exit:list-item[97,194] exit:list-unordered[0,194] end=194
```

## parses: tree

```
Root[0,194]
  children: List[0,194]
    children[0]: ListItem[0,97]
      children: Paragraph[2,97]
        children: Text[2,96] value="[ ] this is a long long long long long long long long long long long long long long paragraph."
    children[1]: ListItem[97,194]
      children: Paragraph[99,194]
        children: Text[99,193] value="[x] this is a long long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
- [ ] this is a long long long long long long long long long long long long long long paragraph.
- [x] this is a long long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"copy"}: code

```
- [ ] this is a long long long long long long long long long long long long long long paragraph.
- [x] this is a long long long long long long long long long long long long long long paragraph.

```
