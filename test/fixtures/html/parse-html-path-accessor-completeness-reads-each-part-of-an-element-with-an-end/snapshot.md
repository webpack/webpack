## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,24|18,23] attr[29,30|31,32] open[24,33|25,28] text[33,34] close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="table" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Element[7,24] name="tbody" name[8,10] content[11,24]
          childNodes: Element[7,24] name="tr" name[8,10] content[11,24] startTag[7,11]
            childNodes: Element[11,24] name="td" name[12,14] content[15,24] startTag[11,15]
              childNodes: Text[15,16] value="x"
      childNodes[1]: Element[24,40] name="div" name[25,28] content[33,34] startTag[24,33] endTag[34,40]
        attributes: Attribute[29,32] name="a" value="1" name[29,30] value[31,32]
        childNodes: Text[33,34] value="y"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<table><tr><td>x</table><div a=1>y</div>
```

## parses {"fields":["name","startOf:name","endOf:name","startOf:startTag","endOf:startTag","startOf:content","endOf:content","startOf:endTag","endOf:endTag","startOf:publicId","endOf:publicId"],"check":{"fixture":"parts"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="table" name[1,6] content[7,16] startTag[0,7] endTag[16,24]
        childNodes: Element[7,24] name="tbody" name[8,10] content[11,24]
          childNodes: Element[7,24] name="tr" name[8,10] content[11,24] startTag[7,11]
            childNodes: Element[11,24] name="td" name[12,14] content[15,24] startTag[11,15]
              childNodes: Text[15,16] value="x"
      childNodes[1]: Element[24,40] name="div" name[25,28] content[33,34] startTag[24,33] endTag[34,40]
        attributes: Attribute[29,32] name="a" value="1" name[29,30] value[31,32]
        childNodes: Text[33,34] value="y"
```

## parses {"fields":["name","startOf:name","endOf:name","startOf:startTag","endOf:startTag","startOf:content","endOf:content","startOf:endTag","endOf:endTag","startOf:publicId","endOf:publicId"],"check":{"fixture":"parts"}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## parses {"fields":["name","startOf:name","endOf:name","startOf:startTag","endOf:startTag","startOf:content","endOf:content","startOf:endTag","endOf:endTag","startOf:publicId","endOf:publicId"],"check":{"fixture":"parts"}}: fields

```
Document[0,0] name="" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
  Element[0,0] name="html" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
    Element[0,0] name="head" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
    Element[0,0] name="body" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
      Element[0,24] name="table" startOf:name=1 endOf:name=6 startOf:startTag=0 endOf:startTag=7 startOf:content=7 endOf:content=16 startOf:endTag=16 endOf:endTag=24 startOf:publicId=-1 endOf:publicId=-1
        Element[7,24] name="tbody" startOf:name=8 endOf:name=10 startOf:startTag=-1 endOf:startTag=-1 startOf:content=11 endOf:content=24 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
          Element[7,24] name="tr" startOf:name=8 endOf:name=10 startOf:startTag=7 endOf:startTag=11 startOf:content=11 endOf:content=24 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
            Element[11,24] name="td" startOf:name=12 endOf:name=14 startOf:startTag=11 endOf:startTag=15 startOf:content=15 endOf:content=24 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
              Text[15,16] name="" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
      Element[24,40] name="div" startOf:name=25 endOf:name=28 startOf:startTag=24 endOf:startTag=33 startOf:content=33 endOf:content=34 startOf:endTag=34 endOf:endTag=40 startOf:publicId=-1 endOf:publicId=-1
        Text[33,34] name="" startOf:name=-1 endOf:name=-1 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
        Attribute[29,32] name="a" startOf:name=29 endOf:name=30 startOf:startTag=-1 endOf:startTag=-1 startOf:content=-1 endOf:content=-1 startOf:endTag=-1 endOf:endTag=-1 startOf:publicId=-1 endOf:publicId=-1
```

## parses {"fields":["name","startOf:name","endOf:name","startOf:startTag","endOf:startTag","startOf:content","endOf:content","startOf:endTag","endOf:endTag","startOf:publicId","endOf:publicId"],"check":{"fixture":"parts"}}: check

```
{"asserted":[{"html":"-1/-1 -1/-1 -1/-1 -1/-1 -1/-1","head":"-1/-1 -1/-1 -1/-1 -1/-1 -1/-1","body":"-1/-1 -1/-1 -1/-1 -1/-1 -1/-1","table":"1/6 0/7 7/16 16/24 -1/-1","tbody":"8/10 -1/-1 11/24 -1/-1 -1/-1","tr":"8/10 7/11 11/24 -1/-1 -1/-1","td":"12/14 11/15 15/24 -1/-1 -1/-1","div":"25/28 24/33 33/34 34/40 -1/-1"}]}
```
