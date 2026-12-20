## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:data[0,21] exit:data[0,21] enter:data[21,28] exit:data[21,28] exit:chunk-text[0,28] exit:paragraph[0,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,61] enter:chunk-text[30,60] enter:data[30,51] exit:data[30,51] enter:emphasis[51,54] enter:attention-sequence[51,52] exit:attention-sequence[51,52] enter:chunk-text[52,53] enter:data[52,53] exit:data[52,53] exit:chunk-text[52,53] enter:attention-sequence[53,54] exit:attention-sequence[53,54] exit:emphasis[51,54] enter:data[54,60] exit:data[54,60] exit:chunk-text[30,60] exit:paragraph[30,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:paragraph[62,85] enter:chunk-text[62,85] enter:data[62,83] exit:data[62,83] enter:data[83,85] exit:data[83,85] exit:chunk-text[62,85] exit:paragraph[62,85] end=85
```

## parses: tree

```
Root[0,85]
  children[0]: Paragraph[0,29]
    children[0]: Text[0,23] value="https://example.com/a[b"
    children[1]: Text[23,28] value="&"
  children[1]: Paragraph[30,61]
    children[0]: Text[30,51] value="https://example.com/a"
    children[1]: Emphasis[51,54]
      children: Text[52,53] value="b"
    children[2]: Text[54,55] value="c"
    children[3]: Text[55,60] value="&"
  children[2]: Paragraph[62,85]
    children: Text[62,85] value="https://example.com/a[b"
```

## prints {"mode":"beautify"}: code

```
https://example.com/a[b&amp;

https://example.com/a*b*c&amp;

https://example.com/a[b
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[https://example.com/a\[b](https://example.com/a[b)&amp;

[https://example.com/a\*b\*c](https://example.com/a*b*c)&amp;

https://example.com/a[b
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[https://example.com/a\[b](https://example.com/a[b)&amp;

[https://example.com/a\*b\*c](https://example.com/a*b*c)&amp;

https://example.com/a[b
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,85]
  children[0]: Paragraph[0,29]
    children[0]: Link[0,23] autolink url="https://example.com/a[b"
      children: Text[0,23] value="https://example.com/a[b"
    children[1]: Text[23,28] value="&"
  children[1]: Paragraph[30,61]
    children[0]: Link[30,55] autolink url="https://example.com/a*b*c"
      children: Text[30,55] value="https://example.com/a*b*c"
    children[1]: Text[55,60] value="&"
  children[2]: Paragraph[62,85]
    children: Link[62,85] autolink url="https://example.com/a[b"
      children: Text[62,85] value="https://example.com/a[b"
```
