## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] comment[13,21|17,18|13,17]<!-- open[21,27|22,26] text[27,28] close[28,35|30,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,6] name="head" name[1,5] content[6,6] startTag[0,6]
    childNodes[1]: Comment[13,21] value="c"
    childNodes[2]: Element[21,35] name="body" name[22,26] content[27,28] startTag[21,27] endTag[28,35]
      childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<head></head><!--c--><body>x</body>
```

## prints {"mode":"minify"}: code

```
<head></head><body>x</body>
```
