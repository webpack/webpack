## tokenizes: tokens

```
text[0,27] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,27] value="mask:url(\"a\n\"x\") url(b.png)"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
mask:url("a
"x") url(b.png)
```

## parses {"entry":"parseCssUrls"}: answer

```
[["b.png",21,26]]
```
