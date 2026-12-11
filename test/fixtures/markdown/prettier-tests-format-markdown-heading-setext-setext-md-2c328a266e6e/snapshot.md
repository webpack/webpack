## tokenizes: tokens

```
enter:setext-heading[0,7] enter:chunk-text[0,2] enter:data[0,2] exit:data[0,2] exit:chunk-text[0,2] enter:setext-heading-line[3,7] exit:setext-heading-line[3,7] exit:setext-heading[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:setext-heading[8,15] enter:chunk-text[8,10] enter:data[8,10] exit:data[8,10] exit:chunk-text[8,10] enter:setext-heading-line[11,15] exit:setext-heading-line[11,15] exit:setext-heading[8,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Heading[0,7] value=1 setext
    children: Text[0,2] value="h1"
  children[1]: Heading[8,15] value=2 setext
    children: Text[8,10] value="h2"
```

## prints {"mode":"beautify"}: code

```
h1
===

h2
---
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
h1
===

| h2 |
| --- |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
h1
===

| h2 |
| --- |
```
