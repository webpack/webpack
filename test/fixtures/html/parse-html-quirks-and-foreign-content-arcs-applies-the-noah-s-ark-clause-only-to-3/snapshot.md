## tokenizes: tokens

```
open[0,3|1,2] attr[6,7|8,9] open[3,10|4,5] attr[13,14|15,16] open[10,17|11,12] attr[20,21|22,23] open[17,24|18,19] attr[27,28|29,30] open[24,31|25,26] text[31,32] close[32,36|34,35] text[36,41] end=41
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="p" name[1,2] content[3,32] startTag[0,3] endTag[32,36]
        childNodes: Element[3,32] name="b" name[4,5] content[10,32] startTag[3,10]
          attributes: Attribute[6,9] name="x" value="1" name[6,7] value[8,9]
          childNodes: Element[10,32] name="b" name[11,12] content[17,32] startTag[10,17]
            attributes: Attribute[13,16] name="x" value="2" name[13,14] value[15,16]
            childNodes: Element[17,32] name="b" name[18,19] content[24,32] startTag[17,24]
              attributes: Attribute[20,23] name="x" value="1" name[20,21] value[22,23]
              childNodes: Element[24,32] name="b" name[25,26] content[31,32] startTag[24,31]
                attributes: Attribute[27,30] name="x" value="1" name[27,28] value[29,30]
                childNodes: Text[31,32] value="t"
      childNodes[1]: Element[0,0] name="b"
        attributes: Attribute[-1,-1] name="x" value="1"
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="x" value="2"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="x" value="1"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="x" value="1"
              childNodes: Text[36,41] value="after"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[32,36]:unexpected-end-tag warning[41,41]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><b x=1><b x=2><b x=1><b x=1>t</b></b></b></b></p><b x=1><b x=2><b x=1><b x=1>after</b></b></b></b>
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="p" name[1,2] content[3,32] startTag[0,3] endTag[32,36]
        childNodes: Element[3,32] name="b" name[4,5] content[10,32] startTag[3,10]
          attributes: Attribute[6,9] name="x" value="1" name[6,7] value[8,9]
          childNodes: Element[10,32] name="b" name[11,12] content[17,32] startTag[10,17]
            attributes: Attribute[13,16] name="x" value="2" name[13,14] value[15,16]
            childNodes: Element[17,32] name="b" name[18,19] content[24,32] startTag[17,24]
              attributes: Attribute[20,23] name="x" value="1" name[20,21] value[22,23]
              childNodes: Element[24,32] name="b" name[25,26] content[31,32] startTag[24,31]
                attributes: Attribute[27,30] name="x" value="1" name[27,28] value[29,30]
                childNodes: Text[31,32] value="t"
      childNodes[1]: Element[0,0] name="b"
        attributes: Attribute[-1,-1] name="x" value="1"
        childNodes: Element[0,0] name="b"
          attributes: Attribute[-1,-1] name="x" value="2"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="x" value="1"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="x" value="1"
              childNodes: Text[36,41] value="after"
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[32,36]:unexpected-end-tag warning[41,41]:expected-closing-tag-but-got-eof
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: fields

```
Document[0,0] name=""
  Element[0,0] name="html"
    Element[0,0] name="head"
    Element[0,0] name="body"
      Element[0,36] name="p"
        Element[3,32] name="b"
          Element[10,32] name="b"
            Element[17,32] name="b"
              Element[24,32] name="b"
                Text[31,32] name=""
                Attribute[27,30] name="x"
              Attribute[20,23] name="x"
            Attribute[13,16] name="x"
          Attribute[6,9] name="x"
      Element[0,0] name="b"
        Element[0,0] name="b"
          Element[0,0] name="b"
            Element[0,0] name="b"
              Text[36,41] name=""
              Attribute[-1,-1] name="x"
            Attribute[-1,-1] name="x"
          Attribute[-1,-1] name="x"
        Attribute[-1,-1] name="x"
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: check

```
{"asserted":[4]}
```
