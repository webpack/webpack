## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:code-text[0,21] enter:code-text-sequence[0,1] exit:code-text-sequence[0,1] enter:code-text-data[1,20] exit:code-text-data[1,20] enter:code-text-sequence[20,21] exit:code-text-sequence[20,21] exit:code-text[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,32] enter:chunk-text[23,32] enter:data[23,25] exit:data[23,25] enter:emphasis[25,32] enter:attention-sequence[25,26] exit:attention-sequence[25,26] enter:chunk-text[26,31] enter:data[26,30] exit:data[26,30] enter:data[30,31] exit:data[30,31] exit:chunk-text[26,31] enter:attention-sequence[31,32] exit:attention-sequence[31,32] exit:emphasis[25,32] exit:chunk-text[23,32] exit:paragraph[23,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,22]
    children: InlineCode[0,21] value="someone@example.com"
  children[1]: Paragraph[23,32]
    children[0]: Text[23,25] value="``"
    children[1]: Emphasis[25,32]
      children[0]: Text[26,30] value="test"
      children[1]: Text[30,31] value="`"
```

## prints {"mode":"beautify"}: code

```
`someone@example.com`

``*test`*
```
