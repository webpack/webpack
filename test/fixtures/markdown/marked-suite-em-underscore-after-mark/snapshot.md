## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,13] enter:chunk-text[1,12] enter:data[1,12] exit:data[1,12] exit:chunk-text[1,12] exit:paragraph[1,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,20] enter:chunk-text[14,19] enter:data[14,19] exit:data[14,19] exit:chunk-text[14,19] exit:paragraph[14,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,27] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:paragraph[21,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,34] enter:chunk-text[28,33] enter:data[28,33] exit:data[28,33] exit:chunk-text[28,33] exit:paragraph[28,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,45] enter:chunk-text[35,44] enter:data[35,39] exit:data[35,39] enter:emphasis[39,44] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] enter:attention-sequence[43,44] exit:attention-sequence[43,44] exit:emphasis[39,44] exit:chunk-text[35,44] exit:paragraph[35,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,54] enter:chunk-text[46,53] enter:data[46,47] exit:data[46,47] enter:emphasis[47,52] enter:attention-sequence[47,48] exit:attention-sequence[47,48] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] enter:attention-sequence[51,52] exit:attention-sequence[51,52] exit:emphasis[47,52] enter:data[52,53] exit:data[52,53] exit:chunk-text[46,53] exit:paragraph[46,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: Paragraph[1,13]
    children: Text[1,12] value="كَتَبَ_قطة_"
  children[1]: Paragraph[14,20]
    children: Text[14,19] value="a‏_b_"
  children[2]: Paragraph[21,27]
    children: Text[21,26] value="a‍_b_"
  children[3]: Paragraph[28,34]
    children: Text[28,33] value="x́_y_"
  children[4]: Paragraph[35,45]
    children[0]: Text[35,39] value="كتب "
    children[1]: Emphasis[39,44] underscore
      children: Text[40,43] value="قطة"
  children[5]: Paragraph[46,54]
    children[0]: Text[46,47] value="("
    children[1]: Emphasis[47,52] underscore
      children: Text[48,51] value="قطة"
    children[2]: Text[52,53] value=")"
```

## prints {"mode":"beautify"}: code

```
كَتَبَ_قطة_

a‏_b_

a‍_b_

x́_y_

كتب _قطة_

(_قطة_)
```

## prints {"mode":"copy"}: code

```

كَتَبَ_قطة_

a‏_b_

a‍_b_

x́_y_

كتب _قطة_

(_قطة_)

```
