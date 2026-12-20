## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,19|13,18] text[19,20] close[20,28|22,27] close[28,35|30,34] text[35,36] open[36,42|37,41] text[42,43] close[43,50|45,49] close[50,57|52,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,57] name="html" name[1,5] content[6,50] startTag[0,6] endTag[50,57]
    childNodes[0]: Element[6,28] name="head" name[7,11] content[12,28] startTag[6,12]
      childNodes: Element[12,28] name="title" name[13,18] content[19,20] startTag[12,19] endTag[20,28]
        childNodes: Text[19,20] value="t"
    childNodes[1]: Text[35,36] value=" "
    childNodes[2]: Element[36,57] name="body" name[37,41] content[42,57] startTag[36,42]
      childNodes: Text[42,43] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head><title>t</title></head> <body>x</body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><body>x</body></html>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<title>t</title>x
```
