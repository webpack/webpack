## tokenizes: tokens

```
enter:list-unordered[0,51] enter:list-item[0,51] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,50] enter:data[2,47] exit:data[2,47] enter:code-text[47,50] enter:code-text-sequence[47,48] exit:code-text-sequence[47,48] enter:code-text-data[48,49] exit:code-text-data[48,49] enter:code-text-sequence[49,50] exit:code-text-sequence[49,50] exit:code-text[47,50] exit:chunk-text[2,50] exit:list-item[0,51] exit:list-unordered[0,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,61] enter:chunk-text[52,61] enter:data[52,61] exit:data[52,61] exit:chunk-text[52,61] exit:paragraph[52,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: List[0,51]
    children: ListItem[0,51]
      children: Paragraph[2,51]
        children[0]: Text[2,47] value="a tight item that ends with an html element: "
        children[1]: InlineCode[47,50] value="x"
  children[1]: Paragraph[52,61]
    children: Text[52,61] value="Paragraph"
```

## prints {"mode":"beautify"}: code

```
* a tight item that ends with an html element: `x`

Paragraph
```
