## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,24] close[24,32|26,31] text[32,33] open[33,43|34,42] open[43,49|44,47|47,48]/ open[49,54|50,53] attr[60,61|63,67|62,63|67,68]" open[54,70|55,59|68,69]/ close[70,76|72,75] open[76,82|77,81] close[82,89|84,88] close[89,100|91,99] text[100,101] open[101,105|102,103|103,104]/ text[105,108] attr[111,116|118,119|117,118|119,120]" open[108,121|109,110] text[121,122] close[122,126|124,125] text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,32] name="title" name[17,22] content[23,24] startTag[16,23] endTag[24,32]
        childNodes: Text[23,24] value="t"
      childNodes[1]: Text[32,33] value="\n"
      childNodes[2]: Element[33,43] name="noscript" name[34,42] content[43,43] startTag[33,43]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[43,49] name="svg" svg selfClosing name[44,47] content[49,49] startTag[43,49]
      childNodes[1]: Element[49,76] name="svg" svg name[50,53] content[54,70] startTag[49,54] endTag[70,76]
        childNodes: Element[54,70] name="path" svg selfClosing name[55,59] content[70,70] startTag[54,70]
          attributes: Attribute[60,68] name="d" value="M0 0" name[60,61] value[63,67]
      childNodes[2]: Element[76,89] name="math" mathml name[77,81] content[82,82] startTag[76,82] endTag[82,89]
      childNodes[3]: Text[100,101] value="\n"
      childNodes[4]: Element[101,127] name="a" name[102,103] content[105,127] startTag[101,105]
        childNodes[0]: Text[105,108] value="x  "
        childNodes[1]: Element[108,126] name="b" name[109,110] content[121,122] startTag[108,121] endTag[122,126]
          attributes: Attribute[111,120] name="title" value="c" name[111,116] value[118,119]
          childNodes: Text[121,122] value="y"
        childNodes[2]: Text[126,127] value="\n"
```

## parses: errors

```
warning[43,49]:unexpected-inhead-noscript-tag warning[89,100]:unexpected-end-tag warning[101,105]:non-void-html-element-start-tag-with-trailing-solidus warning[127,127]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>t</title>
<noscript><svg/><svg><path d="M0 0"/></svg><math></math></noscript>
<a />x  <b title="c">y</b>
</a>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><noscript><svg/><svg><path d="M0 0"/></svg><math></math></noscript>
<a>x  <b title=c>y</b>
</a>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<title>t</title>
<noscript><svg/><svg><path d="M0 0"/></svg><math></math></noscript>
<a/>x  <b title="c">y</b>

```
