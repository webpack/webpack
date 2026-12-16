## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] close[7,11|9,10] comment[11,33|15,30|11,15]<!-- close[33,37|35,36] text[37,38] open[38,41|39,40] open[41,44|42,43] text[44,45] close[45,49|47,48] text[49,50] comment[50,85|54,82|50,54]<!-- close[85,89|87,88] text[89,90] open[90,93|91,92] open[93,99|94,98] text[99,104] close[104,111|106,110] comment[111,179|115,176|111,115]<!-- close[179,183|181,182] text[183,184] open[184,187|185,186] text[187,191] comment[191,224|195,221|191,195]<!-- close[224,228|226,227] text[228,229] end=229
```

## parses: tree

```
Document[0,229]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,37] name="p" name[1,2] content[3,33] startTag[0,3] endTag[33,37]
        childNodes[0]: Element[3,11] name="b" name[4,5] content[6,7] startTag[3,6] endTag[7,11]
          childNodes: Text[6,7] value="x"
        childNodes[1]: Comment[11,33] value=" glued comment "
      childNodes[1]: Text[37,38] value="\n"
      childNodes[2]: Element[38,89] name="p" name[39,40] content[41,85] startTag[38,41] endTag[85,89]
        childNodes[0]: Element[41,49] name="b" name[42,43] content[44,45] startTag[41,44] endTag[45,49]
          childNodes: Text[44,45] value="x"
        childNodes[1]: Text[49,50] value=" "
        childNodes[2]: Comment[50,85] value=" comment with leading space "
      childNodes[3]: Text[89,90] value="\n"
      childNodes[4]: Element[90,183] name="p" name[91,92] content[93,179] startTag[90,93] endTag[179,183]
        childNodes[0]: Element[93,111] name="span" name[94,98] content[99,104] startTag[93,99] endTag[104,111]
          childNodes: Text[99,104] value="hello"
        childNodes[1]: Comment[111,179] value=" a comment that is quite long enough to wrap around the line "
      childNodes[5]: Text[183,184] value="\n"
      childNodes[6]: Element[184,228] name="p" name[185,186] content[187,224] startTag[184,187] endTag[224,228]
        childNodes[0]: Text[187,191] value="text"
        childNodes[1]: Comment[191,224] value=" glued comment after text "
      childNodes[7]: Text[228,229] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><b>x</b><!-- glued comment --></p>
<p><b>x</b> <!-- comment with leading space --></p>
<p
  ><span>hello</span
  ><!-- a comment that is quite long enough to wrap around the line --></p
>
<p>text<!-- glued comment after text --></p>

```

## prints {"mode":"minify"}: code

```
<p><b>x</b></p>
<p><b>x</b> </p>
<p><span>hello</span></p>
<p>text</p>

```

## prints {"mode":"copy"}: code

```
<p><b>x</b><!-- glued comment --></p>
<p><b>x</b> <!-- comment with leading space --></p>
<p><span>hello</span><!-- a comment that is quite long enough to wrap around the line --></p>
<p>text<!-- glued comment after text --></p>

```
