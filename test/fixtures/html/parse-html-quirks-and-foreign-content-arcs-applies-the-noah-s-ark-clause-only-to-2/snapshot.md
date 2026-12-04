## tokenizes: tokens

```
open[0,3|1,2] attr[6,7|8,9] open[3,10|4,5] attr[13,14|15,16] attr[17,18|19,20] open[10,21|11,12] attr[24,25|26,27] open[21,28|22,23] attr[31,32|33,34] open[28,35|29,30] text[35,36] close[36,40|38,39] text[40,45] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,40] name="p" name[1,2] content[3,36] startTag[0,3] endTag[36,40]
        childNodes: Element[3,36] name="b" name[4,5] content[10,36] startTag[3,10]
          attributes: Attribute[6,9] name="x" value="1" name[6,7] value[8,9]
          childNodes: Element[10,36] name="b" name[11,12] content[21,36] startTag[10,21]
            attributes[0]: Attribute[13,16] name="x" value="1" name[13,14] value[15,16]
            attributes[1]: Attribute[17,20] name="y" value="2" name[17,18] value[19,20]
            childNodes: Element[21,36] name="b" name[22,23] content[28,36] startTag[21,28]
              attributes: Attribute[24,27] name="x" value="1" name[24,25] value[26,27]
              childNodes: Element[28,36] name="b" name[29,30] content[35,36] startTag[28,35]
                attributes: Attribute[31,34] name="x" value="1" name[31,32] value[33,34]
                childNodes: Text[35,36] value="t"
      childNodes[1]: Element[0,0] name="b"
        attributes: Attribute[-1,-1] name="x" value="1"
        childNodes: Element[0,0] name="b"
          attributes[0]: Attribute[-1,-1] name="x" value="1"
          attributes[1]: Attribute[-1,-1] name="y" value="2"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="x" value="1"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="x" value="1"
              childNodes: Text[40,45] value="after"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[36,40]:unexpected-end-tag warning[45,45]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><b x=1><b x=1 y=2><b x=1><b x=1>t</b></b></b></b></p><b x=1><b x=1 y=2><b x=1><b x=1>after</b></b></b></b>
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,40] name="p" name[1,2] content[3,36] startTag[0,3] endTag[36,40]
        childNodes: Element[3,36] name="b" name[4,5] content[10,36] startTag[3,10]
          attributes: Attribute[6,9] name="x" value="1" name[6,7] value[8,9]
          childNodes: Element[10,36] name="b" name[11,12] content[21,36] startTag[10,21]
            attributes[0]: Attribute[13,16] name="x" value="1" name[13,14] value[15,16]
            attributes[1]: Attribute[17,20] name="y" value="2" name[17,18] value[19,20]
            childNodes: Element[21,36] name="b" name[22,23] content[28,36] startTag[21,28]
              attributes: Attribute[24,27] name="x" value="1" name[24,25] value[26,27]
              childNodes: Element[28,36] name="b" name[29,30] content[35,36] startTag[28,35]
                attributes: Attribute[31,34] name="x" value="1" name[31,32] value[33,34]
                childNodes: Text[35,36] value="t"
      childNodes[1]: Element[0,0] name="b"
        attributes: Attribute[-1,-1] name="x" value="1"
        childNodes: Element[0,0] name="b"
          attributes[0]: Attribute[-1,-1] name="x" value="1"
          attributes[1]: Attribute[-1,-1] name="y" value="2"
          childNodes: Element[0,0] name="b"
            attributes: Attribute[-1,-1] name="x" value="1"
            childNodes: Element[0,0] name="b"
              attributes: Attribute[-1,-1] name="x" value="1"
              childNodes: Text[40,45] value="after"
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[36,40]:unexpected-end-tag warning[45,45]:expected-closing-tag-but-got-eof
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: fields

```
Document[0,0] name=""
  Element[0,0] name="html"
    Element[0,0] name="head"
    Element[0,0] name="body"
      Element[0,40] name="p"
        Element[3,36] name="b"
          Element[10,36] name="b"
            Element[21,36] name="b"
              Element[28,36] name="b"
                Text[35,36] name=""
                Attribute[31,34] name="x"
              Attribute[24,27] name="x"
            Attribute[13,16] name="x"
            Attribute[17,20] name="y"
          Attribute[6,9] name="x"
      Element[0,0] name="b"
        Element[0,0] name="b"
          Element[0,0] name="b"
            Element[0,0] name="b"
              Text[40,45] name=""
              Attribute[-1,-1] name="x"
            Attribute[-1,-1] name="x"
          Attribute[-1,-1] name="x"
          Attribute[-1,-1] name="y"
        Attribute[-1,-1] name="x"
```

## parses {"fields":["name"],"check":{"fixture":"reconstructed"}}: check

```
{"asserted":[4]}
```
