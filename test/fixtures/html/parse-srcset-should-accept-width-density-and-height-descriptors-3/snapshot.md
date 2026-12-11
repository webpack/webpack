## tokenizes: tokens

```
text[0,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,13] value="a.png 480w 2h"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png 480w 2h
```

## parses {"entry":"parseSrcset"}: answer

```
[["a.png",0,5]]
```
