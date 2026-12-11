## tokenizes: tokens

```
enter:thematic-break[0,4] exit:thematic-break[0,4] enter:list-unordered[4,36] enter:list-item[4,22] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] enter:chunk-text[6,21] enter:data[6,21] exit:data[6,21] exit:chunk-text[6,21] exit:list-item[4,22] enter:list-item[22,36] enter:list-item-prefix[22,23] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[22,23] enter:chunk-text[24,35] enter:data[24,35] exit:data[24,35] exit:chunk-text[24,35] exit:list-item[22,36] exit:list-unordered[4,36] enter:thematic-break[36,40] exit:thematic-break[36,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:atx-heading[41,53] enter:atx-heading-sequence[41,42] exit:atx-heading-sequence[41,42] enter:atx-heading-text[43,52] enter:chunk-text[43,52] enter:data[43,52] exit:data[43,52] exit:chunk-text[43,52] exit:atx-heading-text[43,52] exit:atx-heading[41,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: ThematicBreak[0,4]
  children[1]: List[4,36]
    children[0]: ListItem[4,22]
      children: Paragraph[6,22]
        children: Text[6,21] value="hello:    world"
    children[1]: ListItem[22,36]
      children: Code[24,36] value="    123\n" indented
  children[2]: ThematicBreak[36,40]
  children[3]: Heading[41,53] value=1
    children: Text[43,52] value="something"
```

## prints {"mode":"beautify"}: code

```
***

- hello:    world
-         123

***

# something
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
---
- hello:    world
-         123
---

# something
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
---
- hello:    world
-         123
---

# something
```

## prints {"mode":"copy"}: code

```
---
- hello:    world
-         123
---

# something

```
