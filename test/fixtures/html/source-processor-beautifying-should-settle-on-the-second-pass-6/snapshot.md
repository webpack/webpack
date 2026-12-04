## tokenizes: tokens

```
open[0,6|1,5] text[6,17] close[17,24|19,23] close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,31] name="body" name[1,5] content[6,31] startTag[0,6]
      childNodes: Text[6,17] value=" leading ws"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body> leading ws</body></html>
```

## prints {"mode":"beautify"}: code

```
<body> leading ws</body></html>
```
