## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,6] exit:data[0,6] enter:code-text[6,12] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] enter:code-text-data[7,11] exit:code-text-data[7,11] enter:code-text-sequence[11,12] exit:code-text-sequence[11,12] exit:code-text[6,12] enter:data[12,13] exit:data[12,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,29] enter:chunk-text[15,28] enter:data[15,16] exit:data[15,16] enter:code-text[16,22] enter:code-text-sequence[16,17] exit:code-text-sequence[16,17] enter:code-text-data[17,21] exit:code-text-data[17,21] enter:code-text-sequence[21,22] exit:code-text-sequence[21,22] exit:code-text[16,22] enter:data[22,28] exit:data[22,28] exit:chunk-text[15,28] exit:paragraph[15,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,6] value="\"test "
    children[1]: InlineCode[6,12] value="code"
    children[2]: Text[12,13] value="\""
  children[1]: Paragraph[15,29]
    children[0]: Text[15,16] value="\""
    children[1]: InlineCode[16,22] value="code"
    children[2]: Text[22,28] value=" test\""
```

## prints {"mode":"beautify"}: code

```
"test `code`"

"`code` test"
```

## prints {"mode":"copy"}: code

```
"test `code`"

"`code` test"

```
