## tokenizes: tokens

```
enter:setext-heading[0,7] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] enter:setext-heading-line[5,7] exit:setext-heading-line[5,7] exit:setext-heading[0,7] enter:code-indented[7,14] exit:code-indented[7,14] enter:list-unordered[14,16] enter:list-item[14,16] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] exit:list-item[14,16] exit:list-unordered[14,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Heading[0,7] value=2 setext
    children: Text[0,4] value="[f]:"
  children[1]: Code[7,14] value="xx\n" indented
  children[2]: List[14,16]
    children: ListItem[14,16]
```

## prints {"mode":"beautify"}: code

```
[f]:
---

    xx

- 
```

## prints {"mode":"copy"}: code

```
[f]:
-
    xx
-

```
