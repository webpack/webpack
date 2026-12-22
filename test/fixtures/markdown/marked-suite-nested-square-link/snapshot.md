## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:link[0,25] enter:label-link[0,19] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,18] enter:chunk-text[1,18] enter:data[1,5] exit:data[1,5] enter:code-text[5,8] enter:code-text-sequence[5,6] exit:code-text-sequence[5,6] enter:code-text-data[6,7] exit:code-text-data[6,7] enter:code-text-sequence[7,8] exit:code-text-sequence[7,8] exit:code-text[5,8] enter:data[8,18] exit:data[8,18] exit:chunk-text[1,18] exit:label-text[1,18] enter:label-marker[18,19] exit:label-marker[18,19] exit:label-link[0,19] enter:resource[19,25] enter:resource-destination[20,24] exit:resource-destination[20,24] exit:resource[19,25] exit:link[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,52] enter:chunk-text[27,51] enter:link[27,51] enter:label-link[27,45] enter:label-marker[27,28] exit:label-marker[27,28] enter:label-text[28,44] enter:chunk-text[28,44] enter:data[28,32] exit:data[28,32] enter:character-escape[32,34] exit:character-escape[32,34] enter:data[34,44] exit:data[34,44] exit:chunk-text[28,44] exit:label-text[28,44] enter:label-marker[44,45] exit:label-marker[44,45] exit:label-link[27,45] enter:resource[45,51] enter:resource-destination[46,50] exit:resource-destination[46,50] exit:resource[45,51] exit:link[27,51] exit:chunk-text[27,51] exit:paragraph[27,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Paragraph[0,26]
    children: Link[0,25] url[20,24]
      children[0]: Text[1,5] value="the "
      children[1]: InlineCode[5,8] value="]"
      children[2]: Text[8,18] value=" character"
  children[1]: Paragraph[27,52]
    children: Link[27,51] url[46,50]
      children[0]: Text[28,32] value="the "
      children[1]: Text[32,34] value="`"
      children[2]: Text[34,44] value=" character"
```

## prints {"mode":"beautify"}: code

```
[the `]` character](/url)

[the \` character](/url)
```

## prints {"mode":"copy"}: code

```
[the `]` character](/url)

[the \` character](/url)

```
