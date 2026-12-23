## tokenizes: tokens

```
enter:list-unordered[0,20] enter:list-item[0,20] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[10,19] enter:code-text[10,19] enter:code-text-sequence[10,11] exit:code-text-sequence[10,11] enter:code-text-data[11,18] exit:code-text-data[11,18] enter:code-text-sequence[18,19] exit:code-text-sequence[18,19] exit:code-text[10,19] exit:chunk-text[10,19] exit:list-item[0,20] exit:list-unordered[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: List[0,20]
    children: ListItem[0,20] spread
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="item"
      children[1]: Paragraph[10,20]
        children: InlineCode[10,19] value="foo\tbar"
```

## prints {"mode":"beautify"}: code

```
- item
  
  `foo	bar`
```

## prints {"mode":"copy"}: code

```
- item

  `foo	bar`

```
