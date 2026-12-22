## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,32] enter:chunk-text[16,31] enter:link[16,31] enter:label-link[16,18] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-text[17,17] exit:label-text[17,17] enter:label-marker[17,18] exit:label-marker[17,18] exit:label-link[16,18] enter:resource[18,31] enter:resource-destination[19,22] exit:resource-destination[19,22] enter:resource-title[24,29] exit:resource-title[24,29] exit:resource[18,31] exit:link[16,31] exit:chunk-text[16,31] exit:paragraph[16,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,15]
    children: Text[0,14] value="[](url (xxx())"
  children[1]: Paragraph[16,32]
    children: Link[16,31] url[19,22] title[24,29]
```

## prints {"mode":"beautify"}: code

```
[](url (xxx())

[](url "xxx(")
```

## prints {"mode":"copy"}: code

```
[](url (xxx())

[](url (xxx\())

```
