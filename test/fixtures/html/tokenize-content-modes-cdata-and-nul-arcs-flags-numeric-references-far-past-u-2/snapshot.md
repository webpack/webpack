## tokenizes: tokens

```
warning[0,14]:character-reference-outside-unicode-range text[0,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,14] value="�"
```

## parses: errors

```
warning[0,14]:character-reference-outside-unicode-range warning[0,14]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#99999999999;
```

## prints {"mode":"copy"}: code

```
&#99999999999;
```
