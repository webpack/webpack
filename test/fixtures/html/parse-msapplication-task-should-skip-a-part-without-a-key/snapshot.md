## tokenizes: tokens

```
text[0,16] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,16] value="x;icon-uri=a.png"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-chars
```

## parses {"entry":"parseMsapplicationTask"}: answer

```
[["a.png",11,16]]
```

## prints {"mode":"beautify"}: code

```
x;icon-uri=a.png
```
