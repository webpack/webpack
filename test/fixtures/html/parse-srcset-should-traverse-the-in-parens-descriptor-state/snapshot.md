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
      childNodes: Text[0,22] value="a.png (min-width:1px)x"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png (min-width:1px)x
```

## parses {"entry":"parseSrcset"}: answer

```
throws: Invalid srcset descriptor found in 'a.png (min-width:1px)x' at '(min-width:1px)x'
```
