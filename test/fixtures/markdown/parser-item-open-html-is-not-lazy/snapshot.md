## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:list-item[0,10] exit:list-unordered[0,10] enter:paragraph[10,12] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:paragraph[10,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: List[0,10]
    children: ListItem[0,10]
      children: Html[2,10] value="<a>\na\n"
  children[1]: Paragraph[10,12]
    children: Text[10,11] value="b"
```

## prints {"mode":"beautify"}: code

```
- <a>
  a

b

```

## prints {"mode":"copy"}: code

```
- <a>
  a
b

```
