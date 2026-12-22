## tokenizes: tokens

```
enter:setext-heading[0,9] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] enter:setext-heading-line[7,9] exit:setext-heading-line[7,9] exit:setext-heading[0,9] enter:paragraph[9,38] enter:chunk-text[9,37] enter:data[9,37] exit:data[9,37] exit:chunk-text[9,37] exit:paragraph[9,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:setext-heading[39,48] enter:chunk-text[39,45] enter:data[39,45] exit:data[39,45] exit:chunk-text[39,45] enter:setext-heading-line[46,48] exit:setext-heading-line[46,48] exit:setext-heading[39,48] enter:paragraph[48,56] enter:chunk-text[48,55] enter:data[48,55] exit:data[48,55] exit:chunk-text[48,55] exit:paragraph[48,56] end=56
```

## parses: tree

```
Root[0,56]
  children[0]: Heading[0,9] value=2 setext
    children: Text[0,6] value="[first"
  children[1]: Paragraph[9,38]
    children: Text[9,37] value="second]: https://example.com"
  children[2]: Heading[39,48] value=2 setext
    children: Text[39,45] value="[first"
  children[3]: Paragraph[48,56]
    children: Text[48,55] value="second]"
```

## prints {"mode":"beautify"}: code

```
[first
---

second]: https://example.com

[first
---

second]
```

## prints {"mode":"copy"}: code

```
[first
-
second]: https://example.com

[first
-
second]

```
