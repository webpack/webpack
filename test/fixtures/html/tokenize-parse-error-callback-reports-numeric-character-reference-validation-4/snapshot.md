## tokenizes: tokens

```
warning[1,9]:noncharacter-character-reference text[0,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="a￾b"
```

## parses: errors

```
warning[1,9]:noncharacter-character-reference warning[0,10]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&#xFFFE;b
```

## prints {"mode":"copy"}: code

```
a&#xFFFE;b
```
