## tokenizes: tokens

```
text[0,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,8] value="x{}@-\\61"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
x{}@-\61
```

## parses {"entry":"sheetClosing"}: answer

```
";"
```
