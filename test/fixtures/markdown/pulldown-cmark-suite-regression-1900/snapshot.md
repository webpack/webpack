## tokenizes: tokens

```
enter:setext-heading[0,33] enter:chunk-text[0,30] enter:data[0,30] exit:data[0,30] exit:chunk-text[0,30] enter:setext-heading-line[31,33] exit:setext-heading-line[31,33] exit:setext-heading[0,33] enter:paragraph[33,35] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] exit:paragraph[33,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,44] enter:chunk-text[36,43] enter:data[36,43] exit:data[36,43] exit:chunk-text[36,43] exit:paragraph[36,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: Definition[0,29] name="first" value="first" url[9,28]
  children[1]: Heading[29,33] value=2 setext
    children: Text[29,30] value="\""
  children[2]: Paragraph[33,35]
    children: Text[33,34] value="\""
  children[3]: Paragraph[36,44]
    children: LinkReference[36,43] name="first" value="first"
      children: Text[37,42] value="first"
```

## prints {"mode":"beautify"}: code

```
[first]: https://example.com

"
---

"

[first]
```

## prints {"mode":"copy"}: code

```
[first]: https://example.com
"
-
"

[first]

```
