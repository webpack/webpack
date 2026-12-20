## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] text[12,14] close[14,21|16,20] close[21,28|23,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,28] name="html" name[1,5] content[6,21] startTag[0,6] endTag[21,28]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,28] name="body" name[7,11] content[12,28] startTag[6,12]
      childNodes: Text[12,14] value=" x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><body> x</body></html>
```

## prints {"mode":"minify"}: code

```
<body> x</body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<body> x
```
