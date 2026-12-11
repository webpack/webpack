## tokenizes: tokens

```
enter:setext-heading[0,7] enter:chunk-text[0,2] enter:data[0,2] exit:data[0,2] exit:chunk-text[0,2] enter:setext-heading-line[3,7] exit:setext-heading-line[3,7] exit:setext-heading[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Heading[0,7] value=2 setext
    children: Text[0,2] value="h2"
```

## prints {"mode":"beautify"}: code

```
h2
---
```

## prints {"mode":"copy"}: code

```
h2
---

```
