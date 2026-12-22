## tokenizes: tokens

```
enter:setext-heading[0,15] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] enter:setext-heading-line[13,15] exit:setext-heading-line[13,15] exit:setext-heading[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,28] enter:chunk-text[16,27] enter:data[16,27] exit:data[16,27] exit:chunk-text[16,27] exit:paragraph[16,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Heading[0,15] value=2 setext
    children: Text[0,12] value="[third try]:"
  children[1]: Paragraph[16,28]
    children: Text[16,27] value="[third try]"
```

## prints {"mode":"beautify"}: code

```
[third try]:
---

[third try]
```

## prints {"mode":"copy"}: code

```
[third try]:
-

[third try]

```
