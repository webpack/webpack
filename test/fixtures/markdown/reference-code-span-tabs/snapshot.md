## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:code-text[0,6] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,5] exit:code-text-data[1,5] enter:code-text-sequence[5,6] exit:code-text-sequence[5,6] exit:code-text[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:block-quote[8,19] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,12] enter:data[10,11] exit:data[10,11] enter:data[11,12] exit:data[11,12] exit:chunk-text[10,12] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,18] enter:data[15,17] exit:data[15,17] enter:data[17,18] exit:data[17,18] exit:chunk-text[15,18] exit:block-quote[8,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Paragraph[0,7]
    children: InlineCode[0,6] value="a \tb"
  children[1]: Blockquote[8,19]
    children: Paragraph[10,19]
      children: InlineCode[10,18] value="a \tb"
```

## prints {"mode":"beautify"}: code

```
`a 	b`

> `a 	b`
```

## prints {"mode":"copy"}: code

```
`a
	b`

> `a
> 	b`

```
