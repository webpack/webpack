## tokenizes: tokens

```
text[0,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,22] value="a.png 480w, b.png 800w"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png 480w, b.png 800w
```

## parses {"entry":"parseSrcset"}: answer

```
[["a.png",0,5],["b.png",12,17]]
```
