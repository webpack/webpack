## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:setext-heading[4,21] enter:chunk-text[4,16] enter:data[4,16] exit:data[4,16] exit:chunk-text[4,16] enter:setext-heading-line[17,21] exit:setext-heading-line[17,21] exit:setext-heading[4,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: ThematicBreak[0,4]
  children[1]: Heading[4,21] value=2 setext
    children: Text[4,16] value="hello: world"
```

## prints {"mode":"beautify"}: code

```
***

hello: world
---
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
hello: world
---
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
hello: world
---
```

## prints {"mode":"copy"}: code

```
---
hello: world
---

```
