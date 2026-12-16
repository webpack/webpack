## tokenizes: tokens

```
warning[0,13]:character-reference-outside-unicode-range text[0,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,13] value="�"
```

## parses: errors

```
warning[0,13]:character-reference-outside-unicode-range warning[0,13]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#x110000000;
```

## prints {"mode":"copy"}: code

```
&#x110000000;
```
