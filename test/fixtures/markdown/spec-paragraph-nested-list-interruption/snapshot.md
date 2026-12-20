## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:code-text[0,4] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,3] exit:code-text-data[1,3] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] exit:code-text[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:list-ordered[5,17] enter:list-item[5,17] enter:list-item-prefix[5,7] enter:list-item-value[5,6] exit:list-item-value[5,6] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[5,7] enter:chunk-text[8,16] enter:data[8,16] exit:data[8,16] exit:chunk-text[8,16] exit:list-item[5,17] exit:list-ordered[5,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: Paragraph[0,5]
    children: InlineCode[0,4] value=" a"
  children[1]: List[5,17] value=1 ordered
    children: ListItem[5,17]
      children: List[8,17]
        children: ListItem[8,17]
          children: List[10,17] value=2 ordered
            children: ListItem[10,17]
              children: Paragraph[13,17]
                children: Text[13,16] value="foo"
```

## prints {"mode":"beautify"}: code

```
`  a `

1. - 2. foo
```

## prints {"mode":"copy"}: code

```
` a`
1. - 2. foo

```
