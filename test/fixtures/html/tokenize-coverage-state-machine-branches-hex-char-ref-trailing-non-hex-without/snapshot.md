## tokenizes: tokens

```
warning[6,7]:missing-semicolon-after-character-reference text[0,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,7] value="aAg"
```

## parses: errors

```
warning[6,7]:missing-semicolon-after-character-reference warning[0,7]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
aAg
```

## prints {"mode":"copy"}: code

```
a&#x41g
```
