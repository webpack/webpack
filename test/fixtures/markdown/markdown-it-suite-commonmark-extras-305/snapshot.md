## tokenizes: tokens

```
enter:list-ordered[0,25] enter:list-item[0,18] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:chunk-text[10,17] enter:data[10,17] exit:data[10,17] exit:chunk-text[10,17] exit:list-item[0,18] enter:list-item[18,25] enter:list-item-prefix[18,20] enter:list-item-value[18,19] exit:list-item-value[18,19] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[18,20] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] exit:list-item[18,25] exit:list-ordered[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: List[0,25] value=1 ordered
    children[0]: ListItem[0,18]
      children[0]: Paragraph[3,7]
        children: Text[3,6] value="foo"
      children[1]: Blockquote[10,18]
        children: Paragraph[12,18]
          children: Text[12,17] value="quote"
    children[1]: ListItem[18,25]
      children: Paragraph[21,25]
        children: Text[21,24] value="bar"
```

## prints {"mode":"beautify"}: code

```
1. foo
   > quote
2. bar
```

## prints {"mode":"copy"}: code

```
1. foo
   > quote
2. bar

```
