## tokenizes: tokens

```
text[0,44] end=44
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,44] value="name=n;action-uri=http://x;icon-uri=icon.png"
```

## parses: errors

```
warning[0,44]:expected-doctype-but-got-chars
```

## parses {"entry":"parseMsapplicationTask"}: answer

```
[["icon.png",36,44]]
```

## prints {"mode":"beautify"}: code

```
name=n;action-uri=http://x;icon-uri=icon.png
```
