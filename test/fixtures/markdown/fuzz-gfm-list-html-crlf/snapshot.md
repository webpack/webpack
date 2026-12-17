## tokenizes: tokens

```
enter:list-unordered[0,16] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:list-item[0,9] enter:list-item[9,16] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:list-item[9,16] exit:list-unordered[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: List[0,16]
    children[0]: ListItem[0,9]
      children: Html[2,9] value="<div>\r\n"
    children[1]: ListItem[9,16]
      children: Paragraph[11,16]
        children: Text[11,14] value="foo"
```

## prints {"mode":"beautify"}: code

```
- <div>
- foo

```

## prints {"mode":"copy"}: code

```
- <div>\r
- foo\r

```
