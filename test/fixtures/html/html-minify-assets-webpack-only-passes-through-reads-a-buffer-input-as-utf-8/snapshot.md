## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,15|13,14] text[15,29] close[29,33|31,32] close[33,40|35,39] close[40,47|42,46] end=47
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,47] name="html" name[1,5] content[6,40] startTag[0,6] endTag[40,47]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,47] name="body" name[7,11] content[12,47] startTag[6,12]
      childNodes: Element[12,33] name="p" name[13,14] content[15,29] startTag[12,15] endTag[29,33]
        childNodes: Text[15,29] value="ça va à Zürich"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><p>ça va à Zürich</body></html>
```

## prints {"print":"htmlMinify","minimizer":{"buffer":true,"asset":"page.html"}}: code

```
<body><p>ça va à Zürich</body></html>
```

## prints {"print":"htmlMinify","minimizer":{"buffer":true,"asset":"page.html"}}: minimizer

```
{}
```
