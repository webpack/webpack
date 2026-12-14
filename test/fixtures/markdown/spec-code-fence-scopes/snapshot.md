## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,1] exit:data[0,1] enter:data[1,4] exit:data[1,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:atx-heading[6,14] enter:atx-heading-sequence[6,7] exit:atx-heading-sequence[6,7] enter:atx-heading-text[8,13] enter:chunk-text[8,13] enter:code-text[8,13] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] enter:code-text-data[9,12] exit:code-text-data[9,12] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] exit:code-text[8,13] exit:chunk-text[8,13] exit:atx-heading-text[8,13] exit:atx-heading[6,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:atx-heading[15,22] enter:atx-heading-sequence[15,16] exit:atx-heading-sequence[15,16] enter:atx-heading-text[17,21] enter:chunk-text[17,21] enter:data[17,18] exit:data[17,18] enter:data[18,21] exit:data[18,21] exit:chunk-text[17,21] exit:atx-heading-text[17,21] exit:atx-heading[15,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,28] enter:chunk-text[23,28] enter:code-text[23,28] enter:code-text-sequence[23,24] exit:code-text-sequence[23,24] enter:code-text-data[24,27] exit:code-text-data[24,27] enter:code-text-sequence[27,28] exit:code-text-sequence[27,28] exit:code-text[23,28] exit:chunk-text[23,28] exit:paragraph[23,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Paragraph[0,5]
    children[0]: Text[0,1] value="`"
    children[1]: Text[1,4] value="foo"
  children[1]: Heading[6,14] value=1
    children: InlineCode[8,13] value="bar"
  children[2]: Heading[15,22] value=1
    children[0]: Text[17,18] value="`"
    children[1]: Text[18,21] value="foo"
  children[3]: Paragraph[23,28]
    children: InlineCode[23,28] value="bar"
```

## prints {"mode":"beautify"}: code

```
`foo

# `bar`

# `foo

`bar`
```
