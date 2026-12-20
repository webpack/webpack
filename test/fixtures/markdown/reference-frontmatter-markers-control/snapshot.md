## tokenizes: tokens

```
enter:thematic-break[0,5] exit:thematic-break[0,5] enter:setext-heading[5,15] enter:chunk-text[5,9] enter:data[5,9] exit:data[5,9] exit:chunk-text[5,9] enter:setext-heading-line[10,15] exit:setext-heading-line[10,15] exit:setext-heading[5,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: ThematicBreak[0,5]
  children[1]: Heading[5,15] value=2 setext
    children: Text[5,9] value="a: 1"
```

## prints {"mode":"beautify"}: code

```
***

a: 1
---
```

## prints {"mode":"copy"}: code

```
----
a: 1
----

```
