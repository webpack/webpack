## tokenizes: tokens

```
enter:list-unordered[0,16] enter:list-item[0,16] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:data[2,6] exit:data[2,6] enter:character-escape[6,8] exit:character-escape[6,8] enter:data[8,9] exit:data[8,9] enter:character-escape[9,11] exit:character-escape[9,11] exit:chunk-text[2,11] enter:list-unordered[14,16] enter:list-item[14,16] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] exit:list-item[14,16] exit:list-unordered[14,16] exit:list-item[0,16] exit:list-unordered[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: List[0,16]
    children: ListItem[0,16]
      children: Heading[2,16] value=2 setext
        children[0]: Text[2,6] value="[ ] "
        children[1]: Text[6,8] value="*"
        children[2]: Text[8,9] value="a"
        children[3]: Text[9,11] value="*"
```

## prints {"mode":"beautify"}: code

```
- [ ] \*a\*
  ---
```

## prints {"mode":"copy"}: code

```
- [ ] \*a\*
  -

```
