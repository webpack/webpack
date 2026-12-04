## tokenizes: tokens

```
open[0,6|1,5] text[6,7] close[7,14|9,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,14] name="Root" name[1,5] content[6,7] startTag[0,6] endTag[7,14]
    childNodes: Text[6,7] value="x"
```

## prints {"xml":true,"mode":"minify"}: code

```
<Root>x</Root>
```

## parses {"fields":["rangeOf:content","rangeOf:endTag"]}: tree

```
Document[0,14]
  childNodes: Element[0,14] name="Root" name[1,5] content[6,7] startTag[0,6] endTag[7,14]
    childNodes: Text[6,7] value="x"
```

## parses {"fields":["rangeOf:content","rangeOf:endTag"]}: fields

```
Document[0,14] rangeOf:content=null rangeOf:endTag=null
  Element[0,14] rangeOf:content=[6,7] rangeOf:endTag=[7,14]
    Text[6,7] rangeOf:content=null rangeOf:endTag=null
```
