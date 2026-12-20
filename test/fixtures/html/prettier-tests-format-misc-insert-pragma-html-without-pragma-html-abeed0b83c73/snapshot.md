## tokenizes: tokens

```
text[0,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,19] value="Hello        World\n"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
Hello        World

```
