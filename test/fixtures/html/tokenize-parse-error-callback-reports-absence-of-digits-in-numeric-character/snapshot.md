## tokenizes: tokens

```
warning[4,5]:absence-of-digits-in-numeric-character-reference text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="a&#x;b"
```

## parses: errors

```
warning[4,5]:absence-of-digits-in-numeric-character-reference warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&amp;#x;b
```

## prints {"mode":"copy"}: code

```
a&#x;b
```
