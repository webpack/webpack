## tokenizes: tokens

```
enter:html-flow[0,11] exit:html-flow[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,18] enter:chunk-text[12,17] enter:emphasis[12,17] enter:attention-sequence[12,13] exit:attention-sequence[12,13] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[12,17] exit:chunk-text[12,17] exit:paragraph[12,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,25] enter:chunk-text[19,24] enter:emphasis[19,24] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[19,24] exit:chunk-text[19,24] exit:paragraph[19,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:html-flow[26,38] exit:html-flow[26,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,43] enter:chunk-text[39,42] enter:data[39,42] exit:data[39,42] exit:chunk-text[39,42] exit:paragraph[39,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Html[0,38] value="<textarea>\n\n*foo*\n\n_bar_\n\n</textarea>\n"
  children[1]: Paragraph[39,43]
    children: Text[39,42] value="baz"
```

## prints {"mode":"beautify"}: code

```
<textarea>

*foo*

_bar_

</textarea>

baz

```
