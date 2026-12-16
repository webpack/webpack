## tokenizes: tokens

```
warning[0,6]:control-character-reference text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="™"
```

## parses: errors

```
warning[0,6]:control-character-reference warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#x99;
```

## prints {"mode":"copy"}: code

```
&#x99;
```
