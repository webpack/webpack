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
      childNodes: Text[0,15] value="a{b:url(x\\\ny\\\nz"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a{b:url(x\
y\
z
```

## parses {"entry":"sheetClosing"}: answer

```
")}"
```
