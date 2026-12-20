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
      childNodes: Text[0,8] value="a.png 0w"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png 0w
```

## parses {"entry":"parseSrcset"}: answer

```
throws: Invalid srcset descriptor found in 'a.png 0w' at '0w'
```
