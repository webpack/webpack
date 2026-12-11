## tokenizes: tokens

```
text[0,30] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,30] value="name=n;icon-uri= icon.png ;x=y"
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
name=n;icon-uri= icon.png ;x=y
```

## parses {"entry":"parseMsapplicationTask"}: answer

```
[["icon.png",17,25]]
```
