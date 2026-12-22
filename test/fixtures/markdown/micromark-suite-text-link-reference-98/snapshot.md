## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,25] enter:data[13,17] exit:data[13,17] enter:code-text[17,25] enter:code-text-sequence[17,18] exit:code-text-sequence[17,18] enter:code-text-data[18,24] exit:code-text-data[18,24] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] exit:code-text[17,25] exit:chunk-text[13,25] exit:paragraph[13,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,25]
    children[0]: Text[13,17] value="[foo"
    children[1]: InlineCode[17,25] value="][ref]"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[foo`][ref]`
```
