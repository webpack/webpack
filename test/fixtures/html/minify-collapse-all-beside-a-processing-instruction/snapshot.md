## tokenizes: tokens

```
open[0,3|1,2] text[3,5] comment[5,10|6,9|5,6]< text[10,11] close[11,15|13,14] text[15,16] open[16,19|17,18] text[19,20] comment[20,25|21,24|20,21]< text[25,27] close[27,31|29,30] text[31,32] open[32,35|33,34] text[35,37] comment[37,42|38,41|37,38]< text[42,44] close[44,48|46,47] text[48,49] open[49,52|50,51] text[52,53] comment[53,58|54,57|53,54]< text[58,59] close[59,63|61,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes[0]: Text[3,5] value="a "
        childNodes[1]: ProcessingInstruction[5,10] name="b"
        childNodes[2]: Text[10,11] value="c"
      childNodes[1]: Text[15,16] value="\n"
      childNodes[2]: Element[16,31] name="p" name[17,18] content[19,27] startTag[16,19] endTag[27,31]
        childNodes[0]: Text[19,20] value="a"
        childNodes[1]: ProcessingInstruction[20,25] name="b"
        childNodes[2]: Text[25,27] value=" c"
      childNodes[3]: Text[31,32] value="\n"
      childNodes[4]: Element[32,48] name="p" name[33,34] content[35,44] startTag[32,35] endTag[44,48]
        childNodes[0]: Text[35,37] value="a "
        childNodes[1]: ProcessingInstruction[37,42] name="b"
        childNodes[2]: Text[42,44] value=" c"
      childNodes[5]: Text[48,49] value="\n"
      childNodes[6]: Element[49,63] name="p" name[50,51] content[52,59] startTag[49,52] endTag[59,63]
        childNodes[0]: Text[52,53] value="a"
        childNodes[1]: ProcessingInstruction[53,58] name="b"
        childNodes[2]: Text[58,59] value="c"
      childNodes[7]: Text[63,64] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a <?b?>c</p>
<p>a<?b?> c</p>
<p>a <?b?> c</p>
<p>a<?b?>c</p>

```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<p>a <?b?>c<p>a <?b?>c<p>a <?b?>c<p>a<?b?>c
```
