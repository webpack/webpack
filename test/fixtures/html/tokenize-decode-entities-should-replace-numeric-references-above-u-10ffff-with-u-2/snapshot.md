## tokenizes: tokens

```
warning[0,10]:character-reference-outside-unicode-range text[0,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="�"
```

## parses: errors

```
warning[0,10]:character-reference-outside-unicode-range warning[0,10]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#1114112;
```

## prints {"mode":"copy"}: code

```
&#1114112;
```
