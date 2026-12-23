## tokenizes: tokens

```
enter:block-quote[0,21] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:chunk-text[10,20] enter:data[10,20] exit:data[10,20] exit:chunk-text[10,20] exit:block-quote[0,21] enter:atx-heading[21,31] enter:atx-heading-sequence[21,22] exit:atx-heading-sequence[21,22] enter:atx-heading-text[23,30] enter:chunk-text[23,30] enter:data[23,30] exit:data[23,30] exit:chunk-text[23,30] exit:atx-heading-text[23,30] exit:atx-heading[21,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Blockquote[0,21]
    children[0]: Definition[2,10] name="r" value="r" url[7,9]
    children[1]: Paragraph[10,21]
      children: Text[14,20] value="# head"
  children[1]: Heading[21,31] value=1
    children: Text[23,30] value="outside"
```

## prints {"mode":"beautify"}: code

```
> [r]: /u
>
> \# head

# outside
```

## prints {"mode":"copy"}: code

```
> [r]: /u
    # head
# outside

```
