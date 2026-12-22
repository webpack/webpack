## tokenizes: tokens

```
enter:list-ordered[0,14] enter:list-item[0,9] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] exit:list-item[0,9] enter:list-item[9,14] enter:list-item-prefix[9,11] enter:list-item-value[9,10] exit:list-item-value[9,10] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[9,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:list-item[9,14] exit:list-ordered[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: List[0,14] value=1 ordered
    children[0]: ListItem[0,9]
      children: Blockquote[3,9]
        children: Paragraph[5,9]
          children: Text[5,8] value="foo"
    children[1]: ListItem[9,14]
      children: Blockquote[12,14]
```

## prints {"mode":"beautify"}: code

```
1. > foo
2. >
```

## prints {"mode":"copy"}: code

```
1. > foo
2. >

```
