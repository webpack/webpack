## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,5] exit:data[0,5] enter:html-text[5,24] exit:html-text[5,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,43] enter:chunk-text[26,42] enter:link[26,42] enter:label-link[26,36] enter:label-marker[26,27] exit:label-marker[26,27] enter:label-text[27,35] enter:chunk-text[27,35] enter:data[27,29] exit:data[27,29] enter:code-text[29,35] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] enter:code-text-data[30,34] exit:code-text-data[30,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[29,35] exit:chunk-text[27,35] exit:label-text[27,35] enter:label-marker[35,36] exit:label-marker[35,36] exit:label-link[26,36] enter:resource[36,42] enter:resource-destination[37,41] exit:resource-destination[37,41] exit:resource[36,42] exit:link[26,42] exit:chunk-text[26,42] exit:paragraph[26,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,73] enter:chunk-text[44,72] enter:link[44,72] enter:label-link[44,66] enter:label-marker[44,45] exit:label-marker[44,45] enter:label-text[45,65] enter:chunk-text[45,65] enter:data[45,47] exit:data[45,47] enter:html-text[47,60] exit:html-text[47,60] enter:data[60,61] exit:data[60,61] enter:html-text[61,65] exit:html-text[61,65] exit:chunk-text[45,65] exit:label-text[45,65] enter:label-marker[65,66] exit:label-marker[65,66] exit:label-link[44,66] enter:resource[66,72] enter:resource-destination[67,71] exit:resource-destination[67,71] exit:resource[66,72] exit:link[44,72] exit:chunk-text[44,72] exit:paragraph[44,73] end=73
```

## parses: tree

```
Root[0,73]
  children[0]: Paragraph[0,25]
    children[0]: Text[0,5] value="[foo "
    children[1]: Html[5,24] value="<bar attr=\"](baz)\">"
  children[1]: Paragraph[26,43]
    children: Link[26,42] url[37,41]
      children[0]: Text[27,29] value="a "
      children[1]: InlineCode[29,35] value="<[>]"
  children[2]: Paragraph[44,73]
    children: Link[44,72] url[67,71]
      children[0]: Text[45,47] value="a "
      children[1]: Html[47,60] value="<b title=\"]\">"
      children[2]: Text[60,61] value="c"
      children[3]: Html[61,65] value="</b>"
```

## prints {"mode":"beautify"}: code

```
[foo <bar attr="](baz)">

[a `<[>]`](/uri)

[a <b title="]">c</b>](/uri)

```
