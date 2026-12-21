## tokenizes: tokens

```
open[0,10|1,9] comment[10,38|14,35|10,14]<!-- text[38,51] close[51,55|53,54] attr[58,60|62,63|61,62|63,64]" open[55,65|56,57] text[65,66] close[66,70|68,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="noscript" name[1,9] content[10,38] startTag[0,10]
        childNodes: Comment[10,38] value="</noscript><p title=\""
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[38,51] value="\" class=\"b\">x"
      childNodes[1]: Element[51,55] name="p" name[52,54] content[55,51] endTag[51,55]
      childNodes[2]: Element[55,70] name="i" name[56,57] content[65,66] startTag[55,65] endTag[66,70]
        attributes: Attribute[58,64] name="id" value="c" name[58,60] value[62,63]
        childNodes: Text[65,66] value="y"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[38,51]:char-in-head-noscript warning[51,55]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<noscript><!--</noscript><p title="-->" class="b">x</p><i id="c">y</i>
```

## prints {"mode":"minify"}: code

```
<noscript><!--</noscript><p title="-->" class="b">x</p><i id=c>y</i>
```
