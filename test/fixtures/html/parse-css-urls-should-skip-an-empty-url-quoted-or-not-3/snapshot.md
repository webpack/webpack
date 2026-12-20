## tokenizes: tokens

```
text[0,25] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,25] value="mask:url( '' ) url(a.png)"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
mask:url( '' ) url(a.png)
```

## parses {"entry":"parseCssUrls"}: answer

```
[["a.png",19,24]]
```
