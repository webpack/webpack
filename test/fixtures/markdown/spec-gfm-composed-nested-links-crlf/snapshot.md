## tokenizes: tokens

```
enter:paragraph[0,54] enter:chunk-text[0,52] enter:strong[0,13] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,11] enter:emphasis[2,7] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[2,7] enter:data[7,11] exit:data[7,11] exit:chunk-text[2,11] enter:attention-sequence[11,13] exit:attention-sequence[11,13] exit:strong[0,13] enter:data[13,15] exit:data[13,15] enter:link[15,52] enter:label-link[15,46] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-text[16,45] enter:chunk-text[16,45] enter:data[16,20] exit:data[16,20] enter:emphasis[20,45] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,44] enter:link[21,44] enter:label-link[21,38] enter:label-marker[21,22] exit:label-marker[21,22] enter:label-text[22,37] enter:chunk-text[22,37] enter:data[22,26] exit:data[22,26] enter:link[26,37] enter:label-link[26,31] enter:label-marker[26,27] exit:label-marker[26,27] enter:label-text[27,30] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:label-text[27,30] enter:label-marker[30,31] exit:label-marker[30,31] exit:label-link[26,31] enter:resource[31,37] enter:resource-destination[32,36] exit:resource-destination[32,36] exit:resource[31,37] exit:link[26,37] exit:chunk-text[22,37] exit:label-text[22,37] enter:label-marker[37,38] exit:label-marker[37,38] exit:label-link[21,38] enter:resource[38,44] enter:resource-destination[39,43] exit:resource-destination[39,43] exit:resource[38,44] exit:link[21,44] exit:chunk-text[21,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[20,45] exit:chunk-text[16,45] exit:label-text[16,45] enter:label-marker[45,46] exit:label-marker[45,46] exit:label-link[15,46] enter:resource[46,52] enter:resource-destination[47,51] exit:resource-destination[47,51] exit:resource[46,52] exit:link[15,52] exit:chunk-text[0,52] exit:paragraph[0,54] end=54
```

## parses: tree

```
Root[0,54]
  children: Paragraph[0,54]
    children[0]: Strong[0,13]
      children[0]: Emphasis[2,7]
        children: Text[3,6] value="foo"
      children[1]: Text[7,11] value=" bar"
    children[1]: Text[13,15] value="\n"
    children[2]: Text[15,20] value="[foo "
    children[3]: Emphasis[20,45]
      children[0]: Text[21,26] value="[bar "
      children[1]: Link[26,37] url[32,36]
        children: Text[27,30] value="baz"
      children[2]: Text[37,44] value="](/uri)"
    children[4]: Text[45,52] value="](/uri)"
```

## prints {"mode":"beautify"}: code

```
"***foo* bar**\r\n[foo *[bar [baz](/uri)](/uri)*](/uri)"
```

## prints {"mode":"copy"}: code

```
"***foo* bar**\r\n[foo *[bar [baz](/uri)](/uri)*](/uri)\r\n"
```
