## tokenizes: tokens

```
enter:atx-heading[0,10] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,9] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:atx-heading-text[2,9] exit:atx-heading[0,10] enter:paragraph[10,33] enter:chunk-text[10,32] enter:data[10,23] exit:data[10,23] enter:code-text[23,26] enter:code-text-sequence[23,24] exit:code-text-sequence[23,24] enter:code-text-data[24,25] exit:code-text-data[24,25] enter:code-text-sequence[25,26] exit:code-text-sequence[25,26] exit:code-text[23,26] enter:data[26,29] exit:data[26,29] enter:code-text[29,32] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] enter:code-text-data[30,31] exit:code-text-data[30,31] enter:code-text-sequence[31,32] exit:code-text-sequence[31,32] exit:code-text[29,32] exit:chunk-text[10,32] exit:paragraph[10,33] end=33
```

## parses: tree

```
Root[0,33]
  children[0]: Heading[0,10] value=1
    children: Text[2,9] value="| 1 | 2"
  children[1]: Paragraph[10,33]
    children[0]: Text[10,18] value="--|--|--"
    children[1]: Text[18,19] value="\n"
    children[2]: Text[19,23] value="x | "
    children[3]: InlineCode[23,26] value="\\"
    children[4]: Text[26,29] value=" | "
    children[5]: InlineCode[29,32] value="x"
```

## prints {"mode":"beautify"}: code

```
# | 1 | 2

--|--|--
x | `\` | `x`
```

## prints {"mode":"copy"}: code

```
# | 1 | 2
--|--|--
x | `\` | `x`

```
