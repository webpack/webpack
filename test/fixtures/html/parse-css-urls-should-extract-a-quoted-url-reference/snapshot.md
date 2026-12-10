## tokenizes: tokens

```
text[0,17] end=17
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,17] value="fill:url(\"a.png\")"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-chars
```

## parses {"entry":"parseCssUrls"}: answer

```
[["a.png",10,15]]
```

## prints {"mode":"beautify"}: code

```
fill:url("a.png")
```
