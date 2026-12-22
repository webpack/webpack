## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:emphasis[0,22] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,21] enter:data[1,3] exit:data[1,3] enter:html-text[3,19] exit:html-text[3,19] enter:data[19,21] exit:data[19,21] exit:chunk-text[1,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[0,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,56] enter:chunk-text[24,55] enter:emphasis[24,55] enter:attention-sequence[24,25] exit:attention-sequence[24,25] enter:chunk-text[25,54] enter:data[25,29] exit:data[25,29] enter:html-text[29,49] exit:html-text[29,49] enter:data[49,54] exit:data[49,54] exit:chunk-text[25,54] enter:attention-sequence[54,55] exit:attention-sequence[54,55] exit:emphasis[24,55] exit:chunk-text[24,55] exit:paragraph[24,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:paragraph[57,101] enter:chunk-text[57,100] enter:strong[57,100] enter:attention-sequence[57,59] exit:attention-sequence[57,59] enter:chunk-text[59,98] enter:data[59,64] exit:data[59,64] enter:html-text[64,93] exit:html-text[64,93] enter:data[93,98] exit:data[93,98] exit:chunk-text[59,98] enter:attention-sequence[98,100] exit:attention-sequence[98,100] exit:strong[57,100] exit:chunk-text[57,100] exit:paragraph[57,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,136] enter:chunk-text[102,135] enter:emphasis[102,135] enter:attention-sequence[102,103] exit:attention-sequence[102,103] enter:chunk-text[103,134] enter:data[103,105] exit:data[103,105] enter:html-text[105,124] exit:html-text[105,124] enter:data[124,125] exit:data[124,125] enter:html-text[125,132] exit:html-text[125,132] enter:data[132,134] exit:data[132,134] exit:chunk-text[103,134] enter:attention-sequence[134,135] exit:attention-sequence[134,135] exit:emphasis[102,135] exit:chunk-text[102,135] exit:paragraph[102,136] end=136
```

## parses: tree

```
Root[0,136]
  children[0]: Paragraph[0,23]
    children: Emphasis[0,22]
      children[0]: Text[1,3] value="a "
      children[1]: Html[3,19] value="<!-- <br> x* -->"
      children[2]: Text[19,21] value=" b"
  children[1]: Paragraph[24,56]
    children: Emphasis[24,55] underscore
      children[0]: Text[25,29] value="see "
      children[1]: Html[29,49] value="<!-- <i>old_</i> -->"
      children[2]: Text[49,54] value=" here"
  children[2]: Paragraph[57,101]
    children: Strong[57,100]
      children[0]: Text[59,64] value="bold "
      children[1]: Html[64,93] value="<img alt=\"x<y**\" src=\"a.png\">"
      children[2]: Text[93,98] value=" text"
  children[3]: Paragraph[102,136]
    children: Emphasis[102,135]
      children[0]: Text[103,105] value="a "
      children[1]: Html[105,124] value="<abbr title=\"a<b*\">"
      children[2]: Text[124,125] value="x"
      children[3]: Html[125,132] value="</abbr>"
      children[4]: Text[132,134] value=" c"
```

## prints {"mode":"beautify"}: code

```
*a <!-- <br> x* --> b*

_see <!-- <i>old_</i> --> here_

**bold <img alt="x<y**" src="a.png"> text**

*a <abbr title="a<b*">x</abbr> c*

```
