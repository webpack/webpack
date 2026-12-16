## tokenizes: tokens

```
text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="a\u007f.png"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a\u007f.png
```

## parses {"entry":"parseSrc"}: answer

```
[["a\u007f.png",0,6]]
```
