## tokenizes: tokens

```
text[0,6] end=6
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="a.png,"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars
```

## parses {"entry":"parseSrcset"}: answer

```
[["a.png",0,5]]
```

## prints {"mode":"beautify"}: code

```
a.png,
```
