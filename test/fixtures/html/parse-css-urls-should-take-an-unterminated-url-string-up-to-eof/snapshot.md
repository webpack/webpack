## tokenizes: tokens

```
text[0,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,15] value="mask:url(\"a.png"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
mask:url("a.png
```

## parses {"entry":"parseCssUrls"}: answer

```
[["a.png",10,15]]
```
