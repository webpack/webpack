## tokenizes: tokens

```
enter:atx-heading[0,10] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,9] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] exit:atx-heading-text[2,9] exit:atx-heading[0,10] enter:paragraph[10,34] enter:chunk-text[10,33] enter:data[10,23] exit:data[10,23] enter:character-escape[23,25] exit:character-escape[23,25] enter:character-escape[25,27] exit:character-escape[25,27] enter:data[27,30] exit:data[27,30] enter:code-text[30,33] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,32] exit:code-text-data[31,32] enter:code-text-sequence[32,33] exit:code-text-sequence[32,33] exit:code-text[30,33] exit:chunk-text[10,33] exit:paragraph[10,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Heading[0,10] value=1
    children: Text[2,9] value="| 1 | 2"
  children[1]: Paragraph[10,34]
    children[0]: Text[10,18] value="--|--|--"
    children[1]: Text[18,19] value="\n"
    children[2]: Text[19,23] value="x | "
    children[3]: Text[23,25] value="`"
    children[4]: Text[25,27] value="`"
    children[5]: Text[27,30] value=" | "
    children[6]: InlineCode[30,33] value="x"
```

## prints {"mode":"beautify"}: code

```
# | 1 | 2

--|--|--
x | \`\` | `x`
```

## prints {"mode":"copy"}: code

```
# | 1 | 2
--|--|--
x | \`\` | `x`

```
