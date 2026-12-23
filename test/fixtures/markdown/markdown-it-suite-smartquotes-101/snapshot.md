## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,1] exit:data[0,1] enter:emphasis[1,6] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[1,6] enter:data[6,11] exit:data[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,18] exit:data[13,18] enter:emphasis[18,23] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] enter:attention-sequence[22,23] exit:attention-sequence[22,23] exit:emphasis[18,23] enter:data[23,24] exit:data[23,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,38] enter:chunk-text[26,37] enter:data[26,27] exit:data[26,27] enter:emphasis[27,36] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,35] enter:data[28,35] exit:data[28,35] exit:chunk-text[28,35] enter:attention-sequence[35,36] exit:attention-sequence[35,36] exit:emphasis[27,36] enter:data[36,37] exit:data[36,37] exit:chunk-text[26,37] exit:paragraph[26,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,1] value="\""
    children[1]: Emphasis[1,6]
      children: Text[2,5] value="foo"
    children[2]: Text[6,11] value=" bar\""
  children[1]: Paragraph[13,25]
    children[0]: Text[13,18] value="\"foo "
    children[1]: Emphasis[18,23]
      children: Text[19,22] value="bar"
    children[2]: Text[23,24] value="\""
  children[2]: Paragraph[26,38]
    children[0]: Text[26,27] value="\""
    children[1]: Emphasis[27,36]
      children: Text[28,35] value="foo bar"
    children[2]: Text[36,37] value="\""
```

## prints {"mode":"beautify"}: code

```
"*foo* bar"

"foo *bar*"

"*foo bar*"
```

## prints {"mode":"copy"}: code

```
"*foo* bar"

"foo *bar*"

"*foo bar*"

```
