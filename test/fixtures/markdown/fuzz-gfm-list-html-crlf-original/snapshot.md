## tokenizes: tokens

```
enter:atx-heading[0,45] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[19,22] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] exit:atx-heading-text[19,22] exit:atx-heading[0,45] enter:line-ending-blank[45,47] exit:line-ending-blank[45,47] enter:list-unordered[47,63] enter:list-item[47,56] enter:list-item-prefix[47,48] enter:list-item-marker[47,48] exit:list-item-marker[47,48] exit:list-item-prefix[47,48] enter:chunk-text[49,54] enter:data[49,54] exit:data[49,54] exit:chunk-text[49,54] exit:list-item[47,56] enter:list-item[56,63] enter:list-item-prefix[56,57] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[56,57] enter:chunk-text[58,61] enter:data[58,61] exit:data[58,61] exit:chunk-text[58,61] exit:list-item[56,63] exit:list-unordered[47,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Heading[0,45] value=1
    children: Text[19,22] value="foo"
  children[1]: List[47,63]
    children[0]: ListItem[47,56]
      children: Html[49,56] value="<div>\r\n"
    children[1]: ListItem[56,63]
      children: Paragraph[58,63]
        children: Text[58,61] value="foo"
```

## prints {"mode":"beautify"}: code

```
# foo

- <div>
- foo

```

## prints {"mode":"copy"}: code

```
#                  foo                     \r
\r
- <div>\r
- foo\r

```
