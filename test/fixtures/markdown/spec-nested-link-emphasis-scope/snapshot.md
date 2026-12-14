## tokenizes: tokens

```
enter:paragraph[0,46] enter:chunk-text[0,45] enter:emphasis[0,7] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,6] enter:data[1,6] exit:data[1,6] exit:chunk-text[1,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[0,7] enter:data[7,8] exit:data[7,8] enter:link[8,45] enter:label-link[8,39] enter:label-marker[8,9] exit:label-marker[8,9] enter:label-text[9,38] enter:chunk-text[9,38] enter:data[9,13] exit:data[9,13] enter:emphasis[13,38] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,37] enter:link[14,37] enter:label-link[14,31] enter:label-marker[14,15] exit:label-marker[14,15] enter:label-text[15,30] enter:chunk-text[15,30] enter:data[15,19] exit:data[15,19] enter:link[19,30] enter:label-link[19,24] enter:label-marker[19,20] exit:label-marker[19,20] enter:label-text[20,23] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:label-text[20,23] enter:label-marker[23,24] exit:label-marker[23,24] exit:label-link[19,24] enter:resource[24,30] enter:resource-destination[25,29] exit:resource-destination[25,29] exit:resource[24,30] exit:link[19,30] exit:chunk-text[15,30] exit:label-text[15,30] enter:label-marker[30,31] exit:label-marker[30,31] exit:label-link[14,31] enter:resource[31,37] enter:resource-destination[32,36] exit:resource-destination[32,36] exit:resource[31,37] exit:link[14,37] exit:chunk-text[14,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[13,38] exit:chunk-text[9,38] exit:label-text[9,38] enter:label-marker[38,39] exit:label-marker[38,39] exit:label-link[8,39] enter:resource[39,45] enter:resource-destination[40,44] exit:resource-destination[40,44] exit:resource[39,45] exit:link[8,45] exit:chunk-text[0,45] exit:paragraph[0,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,93] enter:chunk-text[47,92] enter:data[47,55] exit:data[47,55] enter:link[55,92] enter:label-link[55,86] enter:label-marker[55,56] exit:label-marker[55,56] enter:label-text[56,85] enter:chunk-text[56,85] enter:data[56,60] exit:data[56,60] enter:emphasis[60,85] enter:attention-sequence[60,61] exit:attention-sequence[60,61] enter:chunk-text[61,84] enter:link[61,84] enter:label-link[61,78] enter:label-marker[61,62] exit:label-marker[61,62] enter:label-text[62,77] enter:chunk-text[62,77] enter:data[62,66] exit:data[62,66] enter:link[66,77] enter:label-link[66,71] enter:label-marker[66,67] exit:label-marker[66,67] enter:label-text[67,70] enter:chunk-text[67,70] enter:data[67,70] exit:data[67,70] exit:chunk-text[67,70] exit:label-text[67,70] enter:label-marker[70,71] exit:label-marker[70,71] exit:label-link[66,71] enter:resource[71,77] enter:resource-destination[72,76] exit:resource-destination[72,76] exit:resource[71,77] exit:link[66,77] exit:chunk-text[62,77] exit:label-text[62,77] enter:label-marker[77,78] exit:label-marker[77,78] exit:label-link[61,78] enter:resource[78,84] enter:resource-destination[79,83] exit:resource-destination[79,83] exit:resource[78,84] exit:link[61,84] exit:chunk-text[61,84] enter:attention-sequence[84,85] exit:attention-sequence[84,85] exit:emphasis[60,85] exit:chunk-text[56,85] exit:label-text[56,85] enter:label-marker[85,86] exit:label-marker[85,86] exit:label-link[55,86] enter:resource[86,92] enter:resource-destination[87,91] exit:resource-destination[87,91] exit:resource[86,92] exit:link[55,92] exit:chunk-text[47,92] exit:paragraph[47,93] end=93
```

## parses: tree

```
Root[0,93]
  children[0]: Paragraph[0,46]
    children[0]: Emphasis[0,7]
      children: Text[1,6] value="first"
    children[1]: Text[7,13] value=" [foo "
    children[2]: Emphasis[13,38]
      children[0]: Text[14,19] value="[bar "
      children[1]: Link[19,30] url[25,29]
        children: Text[20,23] value="baz"
      children[2]: Text[30,37] value="](/uri)"
    children[3]: Text[38,45] value="](/uri)"
  children[1]: Paragraph[47,93]
    children[0]: Text[47,60] value="*before [foo "
    children[1]: Emphasis[60,85]
      children[0]: Text[61,66] value="[bar "
      children[1]: Link[66,77] url[72,76]
        children: Text[67,70] value="baz"
      children[2]: Text[77,84] value="](/uri)"
    children[2]: Text[85,92] value="](/uri)"
```

## prints {"mode":"beautify"}: code

```
*first* [foo *[bar [baz](/uri)](/uri)*](/uri)

*before [foo *[bar [baz](/uri)](/uri)*](/uri)
```

## prints {"mode":"copy"}: code

```
*first* [foo *[bar [baz](/uri)](/uri)*](/uri)

*before [foo *[bar [baz](/uri)](/uri)*](/uri)

```
