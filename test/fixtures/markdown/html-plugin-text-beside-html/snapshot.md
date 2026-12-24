## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:data[0,20] exit:data[0,20] enter:code-text[20,23] enter:code-text-sequence[20,21] exit:code-text-sequence[20,21] enter:code-text-data[21,22] exit:code-text-data[21,22] enter:code-text-sequence[22,23] exit:code-text-sequence[22,23] exit:code-text[20,23] enter:html-text[23,31] exit:html-text[23,31] enter:data[31,32] exit:data[31,32] exit:chunk-text[0,32] exit:paragraph[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: Paragraph[0,33]
    children[0]: Text[0,20] value="[a](javascript:alert"
    children[1]: InlineCode[20,23] value="1"
    children[2]: Html[23,31] value="<!--(-->"
    children[3]: Text[31,32] value=")"
```

## prints {"mode":"beautify"}: code

```
[a](javascript:alert`1`<!--(-->)

```
