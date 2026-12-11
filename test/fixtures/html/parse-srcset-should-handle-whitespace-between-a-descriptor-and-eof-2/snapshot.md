## tokenizes: tokens

```
text[0,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,11] value="a.png 1w x2"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png 1w x2
```

## parses {"entry":"parseSrcset"}: answer

```
throws: Invalid srcset descriptor found in 'a.png 1w x2' at 'x2'
```
