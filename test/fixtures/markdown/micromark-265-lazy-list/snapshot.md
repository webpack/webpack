## tokenizes: tokens

```
length 918, sha256 c2ac57334dd38a98
enter:list-unordered[0,20] enter:list-item[0,20] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exi
…
16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] exit:list-item[0,20] exit:list-unordered[0,20] end=20
```

## parses: tree

```
length 825, sha256 fd3fb7d7b3542be5
Root[0,20]
  children: List[0,20]
    children: ListItem[0,20]
      children: Paragraph[2,20]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: T
…
 Text[14,15] value="a"
        children[13]: Text[15,16] value="\n"
        children[14]: Text[16,17] value="a"
        children[15]: Text[17,18] value="\n"
        children[16]: Text[18,19] value="a"
```

## prints {"mode":"beautify"}: code

```
- a
  a
  a
  a
  a
  a
  a
  a
  a
```

## prints {"mode":"copy"}: code

```
- a
a
a
a
a
a
a
a
a

```
