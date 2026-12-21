## tokenizes: tokens

```
open[0,10|1,9] comment[10,30|14,27|10,14]<!-- attr[33,38|40,41|39,40|41,42]" open[30,43|31,32] text[43,44] close[44,48|46,47] close[48,59|50,58] attr[62,64|66,67|65,66|67,68]" open[59,69|60,61] text[69,70] close[70,74|72,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="noscript" name[1,9] content[10,30] startTag[0,10]
        childNodes: Comment[10,30] value=" </noscript> "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[30,48] name="p" name[31,32] content[43,44] startTag[30,43] endTag[44,48]
        attributes: Attribute[33,42] name="title" value="a" name[33,38] value[40,41]
        childNodes: Text[43,44] value="x"
      childNodes[1]: Element[59,74] name="i" name[60,61] content[69,70] startTag[59,69] endTag[70,74]
        attributes: Attribute[62,68] name="id" value="b" name[62,64] value[66,67]
        childNodes: Text[69,70] value="y"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[30,43]:unexpected-inhead-noscript-tag warning[48,59]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<noscript><!-- </noscript> --><p title="a">x</p></noscript><i id="b">y</i>
```

## prints {"mode":"minify"}: code

```
<noscript><!-- </noscript> --><p title=a>x</p></noscript><i id=b>y</i>
```
