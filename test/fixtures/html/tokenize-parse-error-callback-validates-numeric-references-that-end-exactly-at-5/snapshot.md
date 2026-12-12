## tokenizes: tokens

```
warning[2,2]:absence-of-digits-in-numeric-character-reference text[0,2] end=2
```

## parses: tree

```
Document[0,2]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,2] value="&#"
```

## parses: errors

```
warning[2,2]:absence-of-digits-in-numeric-character-reference warning[0,2]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;#
```

## prints {"mode":"minify"}: code

```
&#
```

## prints {"mode":"copy"}: code

```
&#
```
