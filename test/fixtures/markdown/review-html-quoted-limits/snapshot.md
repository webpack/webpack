## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:emphasis[0,20] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,19] enter:html-text[1,14] exit:html-text[1,14] enter:data[14,15] exit:data[14,15] enter:html-text[15,19] exit:html-text[15,19] exit:chunk-text[1,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[0,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,44] enter:chunk-text[22,43] enter:emphasis[22,43] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,42] enter:html-text[23,37] exit:html-text[23,37] enter:data[37,38] exit:data[37,38] enter:html-text[38,42] exit:html-text[38,42] exit:chunk-text[23,42] enter:attention-sequence[42,43] exit:attention-sequence[42,43] exit:emphasis[22,43] exit:chunk-text[22,43] exit:paragraph[22,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:paragraph[45,79] enter:chunk-text[45,78] enter:emphasis[45,78] enter:attention-sequence[45,46] exit:attention-sequence[45,46] enter:chunk-text[46,77] enter:data[46,69] exit:data[46,69] enter:html-text[69,72] exit:html-text[69,72] enter:data[72,73] exit:data[72,73] enter:html-text[73,77] exit:html-text[73,77] exit:chunk-text[46,77] enter:attention-sequence[77,78] exit:attention-sequence[77,78] exit:emphasis[45,78] exit:chunk-text[45,78] exit:paragraph[45,79] end=79
```

## parses: tree

```
Root[0,79]
  children[0]: Paragraph[0,21]
    children: Emphasis[0,20]
      children[0]: Html[1,14] value="<a title=\">\">"
      children[1]: Text[14,15] value="x"
      children[2]: Html[15,19] value="</a>"
  children[1]: Paragraph[22,44]
    children: Emphasis[22,43]
      children[0]: Html[23,37] value="<a\ntitle='>'>"
      children[1]: Text[37,38] value="x"
      children[2]: Html[38,42] value="</a>"
  children[2]: Paragraph[45,79]
    children: Emphasis[45,78]
      children[0]: Text[46,69] value="<a title=\"unterminated "
      children[1]: Html[69,72] value="<b>"
      children[2]: Text[72,73] value="x"
      children[3]: Html[73,77] value="</b>"
```

## prints {"mode":"beautify"}: code

```
*<a title=">">x</a>*

*<a
title='>'>x</a>*

*<a title="unterminated <b>x</b>*

```

## prints {"mode":"copy"}: code

```
*<a title=">">x</a>*

*<a
 title='>'>x</a>*

*<a title="unterminated <b>x</b>*

```
