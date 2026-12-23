## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,2] exit:data[0,2] enter:html-text[2,5] exit:html-text[2,5] enter:data[5,6] exit:data[5,6] enter:html-text[6,10] exit:html-text[6,10] enter:data[10,12] exit:data[10,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,25] enter:chunk-text[14,24] enter:data[14,16] exit:data[14,16] enter:html-text[16,24] exit:html-text[16,24] exit:chunk-text[14,24] exit:paragraph[14,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,34] enter:chunk-text[26,33] enter:data[26,28] exit:data[26,28] enter:html-text[28,33] exit:html-text[28,33] exit:chunk-text[26,33] exit:paragraph[26,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,42] enter:chunk-text[35,41] enter:data[35,37] exit:data[35,37] enter:html-text[37,41] exit:html-text[37,41] exit:chunk-text[35,41] exit:paragraph[35,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,59] enter:chunk-text[43,58] enter:data[43,45] exit:data[43,45] enter:html-text[45,58] exit:html-text[45,58] exit:chunk-text[43,58] exit:paragraph[43,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,70] enter:chunk-text[60,69] enter:data[60,62] exit:data[60,62] enter:html-text[62,67] exit:html-text[62,67] enter:data[67,69] exit:data[67,69] exit:chunk-text[60,69] exit:paragraph[60,70] end=70
```

## parses: tree

```
Root[0,70]
  children[0]: Paragraph[0,13]
    children[0]: Text[0,2] value="a "
    children[1]: Html[2,5] value="<b>"
    children[2]: Text[5,6] value="c"
    children[3]: Html[6,10] value="</b>"
    children[4]: Text[10,12] value=" d"
  children[1]: Paragraph[14,25]
    children[0]: Text[14,16] value="e "
    children[1]: Html[16,24] value="<!--f-->"
  children[2]: Paragraph[26,34]
    children[0]: Text[26,28] value="g "
    children[1]: Html[28,33] value="<?h?>"
  children[3]: Paragraph[35,42]
    children[0]: Text[35,37] value="i "
    children[1]: Html[37,41] value="<!j>"
  children[4]: Paragraph[43,59]
    children[0]: Text[43,45] value="k "
    children[1]: Html[45,58] value="<![CDATA[l]]>"
  children[5]: Paragraph[60,70]
    children[0]: Text[60,62] value="m "
    children[1]: Html[62,67] value="<div>"
    children[2]: Text[67,69] value=" n"
```

## prints {"mode":"beautify"}: code

```
a <b>c</b> d

e <!--f-->

g <?h?>

i <!j>

k <![CDATA[l]]>

m <div> n

```
