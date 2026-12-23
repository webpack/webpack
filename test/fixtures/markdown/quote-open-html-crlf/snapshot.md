## tokenizes: tokens

```
enter:block-quote[0,15] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] enter:block-quote-prefix[12,13] exit:block-quote-prefix[12,13] exit:block-quote[0,15] enter:line-ending-blank[15,17] exit:line-ending-blank[15,17] enter:paragraph[17,20] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:paragraph[17,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Blockquote[0,15]
    children: Html[2,15] value="<pre>\r\n\r\n\r\n"
  children[1]: Paragraph[17,20]
    children: Text[17,18] value="b"
```

## prints {"mode":"beautify"}: code

```
> <pre>\r
>\r
>

b

```

## prints {"mode":"copy"}: code

```
> <pre>\r
>\r
>\r
\r
b\r

```
