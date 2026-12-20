## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,8] enter:code-text[0,8] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,7] exit:code-text-data[1,7] enter:code-text-sequence[7,8] exit:code-text-sequence[7,8] exit:code-text[0,8] exit:chunk-text[0,8] exit:paragraph[0,10] enter:line-ending-blank[10,12] exit:line-ending-blank[10,12] enter:block-quote[12,25] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,16] enter:data[14,15] exit:data[14,15] enter:data[15,16] exit:data[15,16] exit:chunk-text[14,16] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,23] enter:data[20,22] exit:data[20,22] enter:data[22,23] exit:data[22,23] exit:chunk-text[20,23] exit:block-quote[12,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,10]
    children: InlineCode[0,8] value="a b"
  children[1]: Blockquote[12,25]
    children: Paragraph[14,25]
      children: InlineCode[14,23] value="a b"
```

## prints {"mode":"beautify"}: code

```
`a b`

> `a b`
```

## prints {"mode":"copy"}: code

```
`a\r
 	b`\r
\r
> `a\r
>  b`\r

```
