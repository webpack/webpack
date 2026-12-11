## tokenizes: tokens

```
text[0,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,26] value="name=n;action-uri=http://x"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
name=n;action-uri=http://x
```

## parses {"entry":"parseMsapplicationTask"}: answer

```
[]
```
