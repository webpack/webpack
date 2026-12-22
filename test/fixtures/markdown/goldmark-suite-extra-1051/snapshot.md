## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,23] enter:chunk-text[10,22] enter:data[10,12] exit:data[10,12] enter:html-text[12,22] exit:html-text[12,22] exit:chunk-text[10,22] exit:paragraph[10,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,31] enter:chunk-text[24,30] enter:data[24,30] exit:data[24,30] exit:chunk-text[24,30] exit:paragraph[24,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,40] enter:chunk-text[32,39] enter:data[32,34] exit:data[32,34] enter:html-text[34,39] exit:html-text[34,39] exit:chunk-text[32,39] exit:paragraph[32,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,49] enter:chunk-text[41,48] enter:data[41,48] exit:data[41,48] exit:chunk-text[41,48] exit:paragraph[41,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,59] enter:chunk-text[50,58] enter:data[50,52] exit:data[50,52] enter:html-text[52,58] exit:html-text[52,58] exit:chunk-text[50,58] exit:paragraph[50,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,74] enter:chunk-text[60,73] enter:data[60,63] exit:data[60,63] enter:data[63,64] exit:data[63,64] enter:data[64,70] exit:data[64,70] enter:data[70,73] exit:data[70,73] exit:chunk-text[60,73] exit:paragraph[60,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:paragraph[75,93] enter:chunk-text[75,92] enter:data[75,77] exit:data[75,77] enter:html-text[77,92] exit:html-text[77,92] exit:chunk-text[75,92] exit:paragraph[75,93] end=93
```

## parses: tree

```
Root[0,93]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="a <!-- b"
  children[1]: Paragraph[10,23]
    children[0]: Text[10,12] value="c "
    children[1]: Html[12,22] value="<!-- x -->"
  children[2]: Paragraph[24,31]
    children: Text[24,30] value="a <? b"
  children[3]: Paragraph[32,40]
    children[0]: Text[32,34] value="c "
    children[1]: Html[34,39] value="<?x?>"
  children[4]: Paragraph[41,49]
    children: Text[41,48] value="a <!A b"
  children[5]: Paragraph[50,59]
    children[0]: Text[50,52] value="c "
    children[1]: Html[52,58] value="<!A x>"
  children[6]: Paragraph[60,74]
    children: Text[60,73] value="a <![CDATA[ b"
  children[7]: Paragraph[75,93]
    children[0]: Text[75,77] value="c "
    children[1]: Html[77,92] value="<![CDATA[ x ]]>"
```

## prints {"mode":"beautify"}: code

```
a <!-- b

c <!-- x -->

a <? b

c <?x?>

a <!A b

c <!A x>

a <![CDATA[ b

c <![CDATA[ x ]]>

```
