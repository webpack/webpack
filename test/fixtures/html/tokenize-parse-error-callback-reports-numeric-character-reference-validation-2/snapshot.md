## tokenizes: tokens

```
warning[1,11]:character-reference-outside-unicode-range text[0,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,12] value="a�b"
```

## parses: errors

```
warning[1,11]:character-reference-outside-unicode-range warning[0,12]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&#x110000;b
```

## prints {"mode":"copy"}: code

```
a&#x110000;b
```
