## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,14] exit:data[0,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,35] enter:chunk-text[16,34] enter:link[16,34] enter:label-link[16,21] enter:label-marker[16,17] exit:label-marker[16,17] enter:label-text[17,20] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:label-text[17,20] enter:label-marker[20,21] exit:label-marker[20,21] exit:label-link[16,21] enter:resource[21,34] enter:resource-destination[22,25] exit:resource-destination[22,25] enter:resource-title[27,32] exit:resource-title[27,32] exit:resource[21,34] exit:link[16,34] exit:chunk-text[16,34] exit:paragraph[16,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,15]
    children: Text[0,14] value="[foo](bar \"ba)"
  children[1]: Paragraph[16,35]
    children: Link[16,34] url[22,25] title[27,32]
      children: Text[17,20] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo](bar "ba)

[foo](bar "ba\\&#10;z")
```

## prints {"mode":"copy"}: code

```
[foo](bar "ba)

[foo](bar "ba\
z")

```
