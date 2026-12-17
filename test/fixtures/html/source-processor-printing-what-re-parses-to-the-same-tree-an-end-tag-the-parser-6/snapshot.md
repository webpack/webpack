## tokenizes: tokens

```
attr[3,5|6,7] open[0,8|1,2] open[8,14|9,13] close[14,20|16,19] open[20,28|21,27] open[28,35|29,34] close[35,42|37,41] open[42,50|43,49] close[50,57|52,56] open[57,61|58,60] text[61,70] open[70,76|71,75] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,76] name="b" name[1,2] content[8,76] startTag[0,8]
        attributes: Attribute[3,7] name="id" value="1" name[3,5] value[6,7]
        childNodes: Element[8,76] name="form" name[9,13] content[14,76] startTag[8,14]
          childNodes: Element[20,76] name="button" name[21,27] content[28,76] startTag[20,28]
            childNodes: Element[42,76] name="applet" name[43,49] content[50,76] startTag[42,50]
              childNodes: Element[57,76] name="h1" name[58,60] content[61,76] startTag[57,61]
                childNodes[0]: Text[61,70] value="<b>"
                childNodes[1]: Element[70,76] name="form" name[71,75] content[76,76] startTag[70,76]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[14,20]:unexpected-end-tag warning[28,35]:unexpected-start-tag-ignored warning[35,42]:expected-one-end-tag-but-got-another warning[42,50]:unexpected-start-tag-after-body warning[50,57]:unexpected-end-tag warning[76,76]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b id="1"><form></div><button><tbody></body><applet></form><h1>&lt;b&gt;<form>
```

## prints {"mode":"minify"}: code

```
<b id=1><form></div><button><tbody></body><applet></form><h1>&lt;b&gt;<form>
```

## prints {"mode":"copy"}: code

```
<b id=1><form></div><button><tbody></body><applet></form><h1>&lt;b&gt;<form>
```
