## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,16] name="style" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
    childNodes: Text[7,8] value="x"
```

## prints {"xml":true,"mode":"minify"}: code

```
<style>x</style>
```

## parses {"options":{"skip":{"text":true}},"fields":["rangeOf:content"]}: tree

```
Document[0,16]
  childNodes: Element[0,16] name="style" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
```

## parses {"options":{"skip":{"text":true}},"fields":["rangeOf:content"]}: fields

```
Document[0,16] rangeOf:content=null
  Element[0,16] rangeOf:content=[7,8]
```
