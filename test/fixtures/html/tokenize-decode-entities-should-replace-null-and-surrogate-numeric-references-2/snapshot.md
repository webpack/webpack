## tokenizes: tokens

```
warning[0,5]:null-character-reference text[0,5] end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,5] value="�"
```

## parses: errors

```
warning[0,5]:null-character-reference warning[0,5]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#x0;
```

## prints {"mode":"copy"}: code

```
&#x0;
```
