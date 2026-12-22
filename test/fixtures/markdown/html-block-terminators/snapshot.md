## tokenizes: tokens

```
enter:html-flow[0,13] exit:html-flow[0,13] enter:paragraph[13,17] enter:chunk-text[13,16] enter:emphasis[13,16] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] enter:attention-sequence[15,16] exit:attention-sequence[15,16] exit:emphasis[13,16] exit:chunk-text[13,16] exit:paragraph[13,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:html-flow[18,26] exit:html-flow[18,26] enter:paragraph[26,30] enter:chunk-text[26,29] enter:emphasis[26,29] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,28] enter:data[27,28] exit:data[27,28] exit:chunk-text[27,28] enter:attention-sequence[28,29] exit:attention-sequence[28,29] exit:emphasis[26,29] exit:chunk-text[26,29] exit:paragraph[26,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:html-flow[31,36] exit:html-flow[31,36] enter:paragraph[36,40] enter:chunk-text[36,39] enter:emphasis[36,39] enter:attention-sequence[36,37] exit:attention-sequence[36,37] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] enter:attention-sequence[38,39] exit:attention-sequence[38,39] exit:emphasis[36,39] exit:chunk-text[36,39] exit:paragraph[36,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:html-flow[41,54] exit:html-flow[41,54] enter:paragraph[54,58] enter:chunk-text[54,57] enter:emphasis[54,57] enter:attention-sequence[54,55] exit:attention-sequence[54,55] enter:chunk-text[55,56] enter:data[55,56] exit:data[55,56] exit:chunk-text[55,56] enter:attention-sequence[56,57] exit:attention-sequence[56,57] exit:emphasis[54,57] exit:chunk-text[54,57] exit:paragraph[54,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:html-flow[59,71] exit:html-flow[59,71] enter:paragraph[71,75] enter:chunk-text[71,74] enter:emphasis[71,74] enter:attention-sequence[71,72] exit:attention-sequence[71,72] enter:chunk-text[72,73] enter:data[72,73] exit:data[72,73] exit:chunk-text[72,73] enter:attention-sequence[73,74] exit:attention-sequence[73,74] exit:emphasis[71,74] exit:chunk-text[71,74] exit:paragraph[71,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: Html[0,13] value="<!-- a --> b\n"
  children[1]: Paragraph[13,17]
    children: Emphasis[13,16]
      children: Text[14,15] value="c"
  children[2]: Html[18,26] value="<?php?>\n"
  children[3]: Paragraph[26,30]
    children: Emphasis[26,29]
      children: Text[27,28] value="d"
  children[4]: Html[31,36] value="<!x>\n"
  children[5]: Paragraph[36,40]
    children: Emphasis[36,39]
      children: Text[37,38] value="e"
  children[6]: Html[41,54] value="<![CDATA[]]>\n"
  children[7]: Paragraph[54,58]
    children: Emphasis[54,57]
      children: Text[55,56] value="f"
  children[8]: Html[59,71] value="<pre></pre>\n"
  children[9]: Paragraph[71,75]
    children: Emphasis[71,74]
      children: Text[72,73] value="g"
```

## prints {"mode":"beautify"}: code

```
<!-- a --> b

*c*

<?php?>

*d*

<!x>

*e*

<![CDATA[]]>

*f*

<pre></pre>

*g*

```

## prints {"mode":"copy"}: code

```
<!-- a --> b
*c*

<?php?>
*d*

<!x>
*e*

<![CDATA[]]>
*f*

<pre></pre>
*g*

```
