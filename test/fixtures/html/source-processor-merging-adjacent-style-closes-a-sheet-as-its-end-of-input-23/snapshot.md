## tokenizes: tokens

```
text[0,23] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,23] value=".a{color:#\\75rl(foo\"bar"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
.a{color:#\75rl(foo"bar
```

## parses {"entry":"sheetClosing"}: answer

```
"\")}"
```
