## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:thematic-break[4,8] exit:thematic-break[4,8] end=8
```

## parses: tree

```
Root[0,8]
  children[0]: ThematicBreak[0,4]
  children[1]: ThematicBreak[4,8]
```

## prints {"mode":"beautify"}: code

```
***

***
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
---
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
---
```

## prints {"mode":"copy"}: code

```
---
---

```
