## tokenizes: tokens

```
enter:setext-heading[0,34] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] enter:setext-heading-line[17,34] exit:setext-heading-line[17,34] exit:setext-heading[0,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:setext-heading[35,69] enter:chunk-text[35,51] enter:data[35,51] exit:data[35,51] exit:chunk-text[35,51] enter:setext-heading-line[52,69] exit:setext-heading-line[52,69] exit:setext-heading[35,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:atx-heading[70,87] enter:atx-heading-sequence[70,72] exit:atx-heading-sequence[70,72] enter:atx-heading-text[73,86] enter:chunk-text[73,86] enter:data[73,86] exit:data[73,86] exit:chunk-text[73,86] exit:atx-heading-text[73,86] exit:atx-heading[70,87] end=87
```

## parses: tree

```
Root[0,87]
  children[0]: Heading[0,34] value=1 setext
    children: Text[0,16] value="Setext Heading 1"
  children[1]: Heading[35,69] value=2 setext
    children: Text[35,51] value="Setext Heading 2"
  children[2]: Heading[70,87] value=2
    children: Text[73,86] value="ATX Heading 2"
```

## prints {"mode":"beautify"}: code

```
Setext Heading 1
===

Setext Heading 2
---

## ATX Heading 2
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
Setext Heading 1
===

| Setext Heading 2 |
| --- |

## ATX Heading 2
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
Setext Heading 1
===

| Setext Heading 2 |
| --- |

## ATX Heading 2
```
