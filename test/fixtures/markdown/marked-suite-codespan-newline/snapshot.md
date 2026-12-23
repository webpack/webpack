## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:code-text[0,11] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,10] exit:code-text-data[1,10] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] exit:code-text[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-unordered[13,27] enter:list-item[13,27] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] enter:chunk-text[15,20] enter:data[15,16] exit:data[15,16] enter:data[16,20] exit:data[16,20] exit:chunk-text[15,20] enter:chunk-text[21,26] enter:data[21,25] exit:data[21,25] enter:data[25,26] exit:data[25,26] exit:chunk-text[21,26] exit:list-item[13,27] exit:list-unordered[13,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,12]
    children: InlineCode[0,11] value="code code"
  children[1]: List[13,27]
    children: ListItem[13,27]
      children: Paragraph[15,27]
        children: InlineCode[15,26] value="code code"
```

## prints {"mode":"beautify"}: code

```
`code code`

- `code code`
```

## prints {"mode":"copy"}: code

```
`code
code`

- `code
code`

```
