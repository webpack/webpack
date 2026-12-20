## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,29] exit:data[0,29] exit:chunk-text[0,29] exit:paragraph[0,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,59] enter:chunk-text[31,58] enter:data[31,58] exit:data[31,58] exit:chunk-text[31,58] exit:paragraph[31,59] end=59
```

## parses: tree

```
Root[0,59]
  children[0]: Paragraph[0,30]
    children[0]: Text[0,21] value="https://example.com/a"
    children[1]: Text[21,29] value="½"
  children[1]: Paragraph[31,59]
    children[0]: Text[31,52] value="https://example.com/a"
    children[1]: Text[52,58] value="©"
```

## prints {"mode":"beautify"}: code

```
https://example.com/a&frac12;

https://example.com/a&copy;
```

## prints {"mode":"copy"}: code

```
https://example.com/a&frac12;

https://example.com/a&copy;

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,59]
  children[0]: Paragraph[0,30]
    children[0]: Link[0,28] autolink url="https://example.com/a&frac12"
      children: Text[0,28] value="https://example.com/a&frac12"
    children[1]: Text[28,29] value=";"
  children[1]: Paragraph[31,59]
    children[0]: Link[31,52] autolink url="https://example.com/a"
      children: Text[31,52] value="https://example.com/a"
    children[1]: Text[52,58] value="©"
```
