## tokenizes: tokens

```
enter:paragraph[0,54] enter:chunk-text[0,53] enter:data[0,53] exit:data[0,53] exit:chunk-text[0,53] exit:paragraph[0,54] end=54
```

## parses: tree

```
Root[0,54]
  children: Paragraph[0,54]
    children: Text[0,53] value="See https://example.com and www.example.org for more."
```

## prints {"mode":"minify"}: code

```
See https://example.com and www.example.org for more.
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,54]
  children: Paragraph[0,54]
    children[0]: Text[0,4] value="See "
    children[1]: Link[4,23] autolink url="https://example.com"
      children: Text[4,23] value="https://example.com"
    children[2]: Text[23,28] value=" and "
    children[3]: Link[28,43] autolink url="http://www.example.org"
      children: Text[28,43] value="www.example.org"
    children[4]: Text[43,53] value=" for more."
```

## prints {"mode":"beautify"}: code

```
See https://example.com and www.example.org for more.
```
