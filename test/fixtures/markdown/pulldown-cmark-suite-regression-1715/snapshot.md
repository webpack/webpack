## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] exit:list-item[0,18] exit:list-unordered[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote[19,51] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,32] enter:data[21,32] exit:data[21,32] exit:chunk-text[21,32] enter:chunk-text[33,44] enter:data[33,44] exit:data[33,44] exit:chunk-text[33,44] enter:chunk-text[45,50] enter:data[45,50] exit:data[45,50] exit:chunk-text[45,50] exit:block-quote[19,51] end=51
```

## parses: tree

```
Root[0,51]
  children[0]: List[0,18]
    children: ListItem[0,18]
      children[0]: Definition[2,14] name="foo" value="foo" url[9,13]
      children[1]: Paragraph[14,18]
        children: Text[14,17] value="bar"
  children[1]: Blockquote[19,51]
    children[0]: Definition[21,33] name="bar" value="bar" url[28,32]
    children[1]: Definition[33,45] name="baz" value="baz" url[40,44]
    children[2]: Paragraph[45,51]
      children: LinkReference[45,50] name="bar" value="bar"
        children: Text[46,49] value="bar"
```

## prints {"mode":"beautify"}: code

```
- [foo]: test
  bar

> [bar]: test
>
> [baz]: rstr
>
> [bar]
```

## prints {"mode":"copy"}: code

```
- [foo]: test
bar

> [bar]: test
[baz]: rstr
[bar]

```
