## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:strong[0,13] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,11] enter:emphasis[2,7] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[2,7] enter:data[7,11] exit:data[7,11] exit:chunk-text[2,11] enter:attention-sequence[11,13] exit:attention-sequence[11,13] exit:strong[0,13] enter:data[13,14] exit:data[13,14] enter:link[14,51] enter:label-link[14,45] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-text[15,44] enter:chunk-text[15,44] enter:data[15,19] exit:data[15,19] enter:emphasis[19,44] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,43] enter:link[20,43] enter:label-link[20,37] enter:label-marker[20,21] exit:label-marker[20,21] enter:label-text[21,36] enter:chunk-text[21,36] enter:data[21,25] exit:data[21,25] enter:link[25,36] enter:label-link[25,30] enter:label-marker[25,26] exit:label-marker[25,26] enter:label-text[26,29] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] exit:label-text[26,29] enter:label-marker[29,30] exit:label-marker[29,30] exit:label-link[25,30] enter:resource[30,36] enter:resource-destination[31,35] exit:resource-destination[31,35] exit:resource[30,36] exit:link[25,36] exit:chunk-text[21,36] exit:label-text[21,36] enter:label-marker[36,37] exit:label-marker[36,37] exit:label-link[20,37] enter:resource[37,43] enter:resource-destination[38,42] exit:resource-destination[38,42] exit:resource[37,43] exit:link[20,43] exit:chunk-text[20,43] enter:attention-sequence[43,44] exit:attention-sequence[43,44] exit:emphasis[19,44] exit:chunk-text[15,44] exit:label-text[15,44] enter:label-marker[44,45] exit:label-marker[44,45] exit:label-link[14,45] enter:resource[45,51] enter:resource-destination[46,50] exit:resource-destination[46,50] exit:resource[45,51] exit:link[14,51] exit:chunk-text[0,51] exit:paragraph[0,52] end=52
```

## parses: tree

```
Root[0,52]
  children: Paragraph[0,52]
    children[0]: Strong[0,13]
      children[0]: Emphasis[2,7]
        children: Text[3,6] value="foo"
      children[1]: Text[7,11] value=" bar"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,19] value="[foo "
    children[3]: Emphasis[19,44]
      children[0]: Text[20,25] value="[bar "
      children[1]: Link[25,36] url[31,35]
        children: Text[26,29] value="baz"
      children[2]: Text[36,43] value="](/uri)"
    children[4]: Text[44,51] value="](/uri)"
```

## prints {"mode":"beautify"}: code

```
***foo* bar**
[foo *[bar [baz](/uri)](/uri)*](/uri)
```

## prints {"mode":"copy"}: code

```
***foo* bar**
[foo *[bar [baz](/uri)](/uri)*](/uri)

```
