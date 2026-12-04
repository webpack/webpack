## tokenizes: tokens

```
text[0,8] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,8] value="fill:red"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
fill:red
```

## parses {"entry":"parseCssUrls"}: answer

```
[]
```
