## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:code-text[0,4] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,3] exit:code-text-data[1,3] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] exit:code-text[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:list-ordered[5,24] enter:list-item[5,12] enter:list-item-prefix[5,7] enter:list-item-value[5,6] exit:list-item-value[5,6] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[5,7] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:list-item[5,12] enter:list-item[12,24] enter:list-item-prefix[12,14] enter:list-item-value[12,13] exit:list-item-value[12,13] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[12,14] enter:chunk-text[15,23] enter:data[15,23] exit:data[15,23] exit:chunk-text[15,23] exit:list-item[12,24] exit:list-ordered[5,24] end=24
```

## parses: tree

```
Root[0,24]
  children[0]: Paragraph[0,12]
    children[0]: InlineCode[0,4] value=" a"
    children[1]: Text[4,5] value="\n"
    children[2]: Text[5,11] value="2. foo"
  children[1]: List[12,24] value=1 ordered
    children: ListItem[12,24]
      children: List[15,24]
        children: ListItem[15,24]
          children: List[17,24] value=2 ordered
            children: ListItem[17,24]
              children: Paragraph[20,24]
                children: Text[20,23] value="foo"
```

## prints {"mode":"beautify"}: code

```
`  a `
2. foo

1. - 2. foo
```

## prints {"mode":"copy"}: code

```
` a`
2. foo
1. - 2. foo

```
