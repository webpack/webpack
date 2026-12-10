## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:list-item[0,10] exit:list-unordered[0,10] enter:paragraph[10,18] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:paragraph[10,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: List[0,10]
    children: ListItem[0,10]
      children: Heading[2,10] value=1
        children: Text[4,9] value="Title"
  children[1]: Paragraph[10,18]
    children: Text[10,17] value="outside"
```

## prints {"mode":"minify"}: code

```
- # Title

outside
```

## prints {"mode":"beautify"}: code

```
- # Title

outside
```
