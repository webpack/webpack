## tokenizes: tokens

```
warning[2,3]:unexpected-null-character open[0,5|1,4] text[5,6] warning[9,10]:unexpected-null-character close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="x�y" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="t"
```

## parses: errors

```
warning[2,3]:unexpected-null-character warning[0,5]:expected-doctype-but-got-start-tag warning[9,10]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<x\u0000y>t</x\u0000y>
```

## prints {"visit":{"types":["Element"],"exit":false,"fields":["name","rangeOf:endTag"]}}: visits

```
Element[0,0] name="html" rangeOf:endTag=null
Element[0,0] name="head" rangeOf:endTag=null
Element[0,0] name="body" rangeOf:endTag=null
Element[0,12] name="x�y" rangeOf:endTag=[6,12]
```
