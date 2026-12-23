## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:list-ordered[3,7] enter:list-item[3,7] enter:list-item-prefix[3,5] enter:list-item-value[3,4] exit:list-item-value[3,4] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[3,5] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:list-item[3,7] exit:list-ordered[3,7] end=7
```

## parses: tree

```
Root[0,7]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="a"
  children[1]: List[3,7] value=2 ordered
    children: ListItem[3,7]
      children: Paragraph[6,7]
        children: Text[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
a

2. b
```
