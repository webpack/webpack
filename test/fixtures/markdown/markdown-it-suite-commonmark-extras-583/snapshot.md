## tokenizes: tokens

```
enter:list-unordered[0,22] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] exit:list-item[0,15] enter:list-item[15,22] enter:list-item-prefix[15,16] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[15,16] enter:chunk-text[17,21] enter:data[17,21] exit:data[17,21] exit:chunk-text[17,21] exit:list-item[15,22] exit:list-unordered[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: List[0,22]
    children[0]: ListItem[0,15]
      children[0]: Definition[2,10] name="r" value="r" url[7,9]
      children[1]: Paragraph[10,15]
        children: Text[10,14] value="lazy"
    children[1]: ListItem[15,22]
      children: Paragraph[17,22]
        children: Text[17,21] value="next"
```

## prints {"mode":"beautify"}: code

```
- [r]: /u
  lazy
- next
```

## prints {"mode":"copy"}: code

```
- [r]: /u
lazy
- next

```
