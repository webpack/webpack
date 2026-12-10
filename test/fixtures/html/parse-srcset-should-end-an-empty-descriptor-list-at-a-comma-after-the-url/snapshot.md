## tokenizes: tokens

```
text[0,12] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,12] value="a.png ,b.png"
```

## parses: errors

```
warning[0,12]:expected-doctype-but-got-chars
```

## parses {"entry":"parseSrcset"}: answer

```
[["a.png",0,5],["b.png",7,12]]
```

## prints {"mode":"beautify"}: code

```
a.png ,b.png
```
