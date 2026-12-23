## tokenizes: tokens

```
enter:setext-heading[0,12] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] enter:setext-heading-line[8,12] exit:setext-heading-line[8,12] exit:setext-heading[0,12] enter:thematic-break[12,16] exit:thematic-break[12,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Definition[0,8] name="r" value="r" url[5,7]
  children[1]: Heading[8,16] value=2 setext
    children: Text[8,11] value="==="
```

## prints {"mode":"beautify"}: code

```
[r]: /u

\=\=\=
---
```

## prints {"mode":"copy"}: code

```
[r]: /u
===
---

```
