## tokenizes: tokens

```
open[0,6|1,5] comment[6,18|10,15|6,10]<!-- attr[21,26|27,28] open[18,29|19,20] text[29,30] close[30,34|32,33] comment[34,42|38,39|34,38]<!-- comment[42,50|46,47|42,46]<!-- attr[53,55|57,58|56,57|58,59]" open[50,60|51,52] text[60,61] comment[61,74|65,71|61,65]<!-- close[74,78|76,77] comment[78,86|82,83|78,82]<!-- attr[89,94|96,99|95,96|99,100]" open[86,101|87,88] text[101,102] close[102,106|104,105] comment[106,132|110,129|106,110]<!-- comment[132,143|136,140|132,136]<!-- close[143,150|145,149] end=150
```

## parses: tree

```
Document[0,150]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,150] name="main" name[1,5] content[6,143] startTag[0,6] endTag[143,150]
        childNodes[0]: Comment[6,18] value="first"
        childNodes[1]: Element[18,34] name="i" name[19,20] content[29,30] startTag[18,29] endTag[30,34]
          attributes: Attribute[21,28] name="class" value="x" name[21,26] value[27,28]
          childNodes: Text[29,30] value="A"
        childNodes[2]: Comment[34,42] value="a"
        childNodes[3]: Comment[42,50] value="b"
        childNodes[4]: Element[50,78] name="b" name[51,52] content[60,74] startTag[50,60] endTag[74,78]
          attributes: Attribute[53,59] name="id" value="y" name[53,55] value[57,58]
          childNodes[0]: Text[60,61] value="B"
          childNodes[1]: Comment[61,74] value="nested"
        childNodes[5]: Comment[78,86] value="c"
        childNodes[6]: Element[86,106] name="i" name[87,88] content[101,102] startTag[86,101] endTag[102,106]
          attributes: Attribute[89,100] name="class" value="a b" name[89,94] value[96,99]
          childNodes: Text[101,102] value="C"
        childNodes[7]: Comment[106,132] value="[if IE]>ok<![endif]"
        childNodes[8]: Comment[132,143] value="last"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<main
  ><!--first--><i class="x">A</i
  ><!--a--><!--b--><b id="y">B<!--nested--></b
  ><!--c--><i class="a b">C</i
  ><!--[if IE]>ok<![endif]--><!--last--></main
>
```

## prints {"mode":"minify"}: code

```
<main><i class=x>A</i><b id=y>B</b><i class="a b">C</i><!--[if IE]>ok<![endif]--></main>
```

## prints {"mode":"copy"}: code

```
<main><!--first--><i class=x>A</i><!--a--><!--b--><b id="y">B<!--nested--></b><!--c--><i class="a b">C</i><!--[if IE]>ok<![endif]--><!--last--></main>
```
