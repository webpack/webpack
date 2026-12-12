## tokenizes: tokens

```
warning[5,6]:missing-semicolon-after-character-reference text[0,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,7] value="a& b"
```

## parses: errors

```
warning[5,6]:missing-semicolon-after-character-reference warning[0,7]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&amp; b
```

## prints {"mode":"minify"}: code

```
a& b
```

## prints {"mode":"copy"}: code

```
a&amp b
```
