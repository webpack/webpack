## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,1] exit:data[0,1] enter:code-text[1,7] enter:code-text-sequence[1,2] exit:code-text-sequence[1,2] enter:code-text-data[2,6] exit:code-text-data[2,6] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] exit:code-text[1,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,26] enter:chunk-text[9,25] enter:code-text[9,17] enter:code-text-sequence[9,10] exit:code-text-sequence[9,10] enter:code-text-data[10,16] exit:code-text-data[10,16] enter:code-text-sequence[16,17] exit:code-text-sequence[16,17] exit:code-text[9,17] enter:data[17,18] exit:data[17,18] enter:code-text[18,25] enter:code-text-sequence[18,19] exit:code-text-sequence[18,19] enter:code-text-data[19,24] exit:code-text-data[19,24] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] exit:code-text[18,25] exit:chunk-text[9,25] exit:paragraph[9,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,37] enter:chunk-text[27,36] enter:data[27,28] exit:data[27,28] enter:data[28,36] exit:data[28,36] exit:chunk-text[27,36] exit:paragraph[27,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,55] enter:chunk-text[38,54] enter:data[38,39] exit:data[38,39] enter:code-text[39,54] enter:code-text-sequence[39,41] exit:code-text-sequence[39,41] enter:code-text-data[41,52] exit:code-text-data[41,52] enter:code-text-sequence[52,54] exit:code-text-sequence[52,54] exit:code-text[39,54] exit:chunk-text[38,54] exit:paragraph[38,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,75] enter:chunk-text[56,74] enter:data[56,58] exit:data[56,58] enter:code-text[58,72] enter:code-text-sequence[58,59] exit:code-text-sequence[58,59] enter:code-text-data[59,71] exit:code-text-data[59,71] enter:code-text-sequence[71,72] exit:code-text-sequence[71,72] exit:code-text[58,72] enter:data[72,74] exit:data[72,74] exit:chunk-text[56,74] exit:paragraph[56,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,1] value="~"
    children[1]: InlineCode[1,7] value="code"
  children[1]: Paragraph[9,26]
    children[0]: InlineCode[9,17] value="before"
    children[1]: Text[17,18] value="~"
    children[2]: InlineCode[18,25] value="after"
  children[2]: Paragraph[27,37]
    children[0]: Text[27,28] value="`"
    children[1]: Text[28,36] value="~strike~"
  children[3]: Paragraph[38,55]
    children[0]: Text[38,39] value="~"
    children[1]: InlineCode[39,54] value="code ` tick"
  children[4]: Paragraph[56,75]
    children[0]: Text[56,58] value="~~"
    children[1]: InlineCode[58,72] value="deleted code"
    children[2]: Text[72,74] value="~~"
```

## prints {"mode":"beautify"}: code

```
~`code`

`before`~`after`

`~strike~

~``code ` tick``

~~`deleted code`~~
```

## prints {"mode":"copy"}: code

```
~`code`

`before`~`after`

`~strike~

~``code ` tick``

~~`deleted code`~~

```
