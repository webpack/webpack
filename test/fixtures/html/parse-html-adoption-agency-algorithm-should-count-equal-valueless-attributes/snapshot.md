## tokenizes: tokens

```
open[0,3|1,2] attr[6,12|-1,-1] open[3,13|4,5] attr[16,22|-1,-1] open[13,23|14,15] attr[26,32|-1,-1] open[23,33|24,25] attr[36,42|-1,-1] open[33,43|34,35] text[43,44] close[44,48|46,47] open[48,51|49,50] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,48] name="p" name[1,2] content[3,44] startTag[0,3] endTag[44,48]
        childNodes: Element[3,44] name="b" name[4,5] content[13,44] startTag[3,13]
          attributes: Attribute[6,12] name="hidden" name[6,12]
          childNodes: Element[13,44] name="b" name[14,15] content[23,44] startTag[13,23]
            attributes: Attribute[16,22] name="hidden" name[16,22]
            childNodes: Element[23,44] name="b" name[24,25] content[33,44] startTag[23,33]
              attributes: Attribute[26,32] name="hidden" name[26,32]
              childNodes: Element[33,44] name="b" name[34,35] content[43,44] startTag[33,43]
                attributes: Attribute[36,42] name="hidden" name[36,42]
                childNodes: Text[43,44] value="1"
      childNodes[1]: Element[48,52] name="p" name[49,50] content[51,52] startTag[48,51]
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="hidden"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="hidden"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="hidden"
              childNodes: Text[51,52] value="2"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[44,48]:unexpected-end-tag warning[52,52]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><b hidden><b hidden><b hidden><b hidden>1</b></b></b></b></p><p
  ><b hidden><b hidden><b hidden>2</b></b></b></p
>
```

## prints {"mode":"minify"}: code

```
<p><b hidden><b hidden><b hidden><b hidden>1</b></b></b></b><p><b hidden><b hidden><b hidden>2</b></b></b>
```

## prints {"mode":"copy"}: code

```
<p><b hidden><b hidden><b hidden><b hidden>1</p><p>2
```
