## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:html-flow[16,50] exit:html-flow[16,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:html-flow[51,86] exit:html-flow[51,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:paragraph[87,102] enter:chunk-text[87,101] enter:data[87,101] exit:data[87,101] exit:chunk-text[87,101] exit:paragraph[87,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:html-flow[103,154] exit:html-flow[103,154] enter:line-ending-blank[154,155] exit:line-ending-blank[154,155] enter:paragraph[155,164] enter:chunk-text[155,163] enter:data[155,163] exit:data[155,163] exit:chunk-text[155,163] exit:paragraph[155,164] end=164
```

## parses: tree

```
Root[0,164]
  children[0]: Paragraph[0,15]
    children: Text[0,14] value="Paragraph one."
  children[1]: Html[16,50] value="<!-- This is a simple comment -->\n"
  children[2]: Html[51,86] value="<!--\n\tThis is another comment.\n-->\n"
  children[3]: Paragraph[87,102]
    children: Text[87,101] value="Paragraph two."
  children[4]: Html[103,154] value="<!-- one comment block -- -- with two comments -->\n"
  children[5]: Paragraph[155,164]
    children: Text[155,163] value="The end."
```

## prints {"mode":"beautify"}: code

```
Paragraph one.

<!-- This is a simple comment -->

<!--
	This is another comment.
-->

Paragraph two.

<!-- one comment block -- -- with two comments -->

The end.

```
