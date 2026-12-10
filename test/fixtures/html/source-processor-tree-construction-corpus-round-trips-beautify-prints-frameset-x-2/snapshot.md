## tokenizes: tokens

```
text[0,1] end=1
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,1] value="X"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## parses {"options":{"fragmentContext":"svg desc","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,1] value="X"
```

## prints {"mode":"beautify"}: code

```
X
```
