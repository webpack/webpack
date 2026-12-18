## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:code-text[0,7] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,6] exit:code-text-data[1,6] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] exit:code-text[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote[9,20] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,13] enter:data[11,12] exit:data[11,12] enter:data[12,13] exit:data[12,13] exit:chunk-text[11,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,19] enter:data[16,18] exit:data[16,18] enter:data[18,19] exit:data[18,19] exit:chunk-text[16,19] exit:block-quote[9,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Paragraph[0,8]
    children: InlineCode[0,7] value="a b"
  children[1]: Blockquote[9,20]
    children: Paragraph[11,20]
      children: InlineCode[11,19] value="a b"
```

## prints {"mode":"beautify"}: code

```
`a b`

> `a b`
```

## prints {"mode":"copy"}: code

```
`a\r 	b`\r\r> `a\r>  b`\r
```
