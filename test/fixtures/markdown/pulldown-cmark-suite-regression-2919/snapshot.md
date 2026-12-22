## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:code-text[0,14] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,13] exit:code-text-data[1,13] enter:code-text-sequence[13,14] exit:code-text-sequence[13,14] exit:code-text[0,14] enter:data[14,15] exit:data[14,15] enter:code-text[15,23] enter:code-text-sequence[15,16] exit:code-text-sequence[15,16] enter:code-text-data[16,22] exit:code-text-data[16,22] enter:code-text-sequence[22,23] exit:code-text-sequence[22,23] exit:code-text[15,23] enter:data[23,24] exit:data[23,24] enter:code-text[24,30] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] enter:code-text-data[25,29] exit:code-text-data[25,29] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] exit:code-text[24,30] enter:data[30,31] exit:data[30,31] enter:code-text[31,34] enter:code-text-sequence[31,32] exit:code-text-sequence[31,32] enter:code-text-data[32,33] exit:code-text-data[32,33] enter:code-text-sequence[33,34] exit:code-text-sequence[33,34] exit:code-text[31,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children[0]: InlineCode[0,14] value="first\u0000second"
    children[1]: Text[14,15] value="\n"
    children[2]: InlineCode[15,23] value="start\u0000"
    children[3]: Text[23,24] value="\n"
    children[4]: InlineCode[24,30] value="\u0000end"
    children[5]: Text[30,31] value="\n"
    children[6]: InlineCode[31,34] value="\u0000"
```

## prints {"mode":"beautify"}: code

```
`first\u0000second`
`start\u0000`
`\u0000end`
`\u0000`
```

## prints {"mode":"copy"}: code

```
`first\u0000second`
`start\u0000`
`\u0000end`
`\u0000`

```
