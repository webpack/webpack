## tokenizes: tokens

```
text[0,17] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,17] value="a.png 1x  , b.png"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png 1x  , b.png
```

## parses {"entry":"parseSrcset"}: answer

```
[["a.png",0,5],["b.png",12,17]]
```
