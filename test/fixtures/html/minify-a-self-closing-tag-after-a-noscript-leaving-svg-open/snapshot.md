## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,24] close[24,32|26,31] text[32,33] open[33,43|34,42] open[43,48|44,47] open[48,53|49,52] close[53,64|55,63] text[64,65] open[65,69|66,67|67,68]/ text[69,72] attr[75,80|82,83|81,82|83,84]" open[72,85|73,74] text[85,86] close[86,90|88,89] attr[93,98|100,101|99,100|101,102]" open[90,104|91,92|102,103]/ text[104,105] attr[108,113|114,116] open[105,117|106,107] text[117,118] end=118
```

## parses: tree

```
Document[0,118]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,32] name="title" name[17,22] content[23,24] startTag[16,23] endTag[24,32]
        childNodes: Text[23,24] value="t"
      childNodes[1]: Text[32,33] value="\n"
      childNodes[2]: Element[33,43] name="noscript" name[34,42] content[43,43] startTag[33,43]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[43,118] name="div" name[44,47] content[48,118] startTag[43,48]
        childNodes[0]: Element[48,72] name="svg" svg name[49,52] content[53,72] startTag[48,53]
          childNodes[0]: Text[64,65] value="\n"
          childNodes[1]: Element[65,69] name="a" svg selfClosing name[66,67] content[69,69] startTag[65,69]
          childNodes[2]: Text[69,72] value="x  "
        childNodes[1]: Element[72,90] name="b" name[73,74] content[85,86] startTag[72,85] endTag[86,90]
          attributes: Attribute[75,84] name="title" value="c" name[75,80] value[82,83]
          childNodes: Text[85,86] value="y"
        childNodes[2]: Element[90,118] name="i" name[91,92] content[104,118] startTag[90,104]
          attributes: Attribute[93,102] name="title" value="d" name[93,98] value[100,101]
          childNodes[0]: Text[104,105] value="z"
          childNodes[1]: Element[105,118] name="u" name[106,107] content[117,118] startTag[105,117]
            attributes: Attribute[108,116] name="title" value="e/" name[108,113] value[114,116]
            childNodes: Text[117,118] value="\n"
```

## parses: errors

```
warning[43,48]:unexpected-inhead-noscript-tag warning[53,64]:unexpected-end-tag warning[53,64]:unexpected-end-tag warning[72,85]:unexpected-html-element-in-foreign-content warning[90,104]:non-void-html-element-start-tag-with-trailing-solidus warning[118,118]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html>
<title>t</title>
<noscript><div><SVG></noscript>
<a/>x  <b title="c">y</b><i title="d"/>z<u title=e/>

```

## prints {"mode":"minify"}: code

```
<!DOCTYPE html>
<title>t</title>
<noscript><div><SVG></noscript>
<a/>x  <b title=c>y</b><i title=d />z<u title=e/>

```
