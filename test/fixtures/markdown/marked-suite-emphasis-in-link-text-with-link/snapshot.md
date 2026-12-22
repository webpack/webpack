## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:data[0,5] exit:data[0,5] enter:emphasis[5,26] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,25] enter:data[6,10] exit:data[6,10] enter:link[10,21] enter:label-link[10,15] enter:label-marker[10,11] exit:label-marker[10,11] enter:label-text[11,14] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] exit:label-text[11,14] enter:label-marker[14,15] exit:label-marker[14,15] exit:label-link[10,15] enter:resource[15,21] enter:resource-destination[16,20] exit:resource-destination[16,20] exit:resource[15,21] exit:link[10,21] enter:data[21,25] exit:data[21,25] exit:chunk-text[6,25] enter:attention-sequence[25,26] exit:attention-sequence[25,26] exit:emphasis[5,26] enter:data[26,27] exit:data[26,27] enter:data[27,32] exit:data[27,32] exit:chunk-text[0,32] exit:paragraph[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,66] enter:chunk-text[34,65] enter:data[34,39] exit:data[34,39] enter:emphasis[39,59] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,58] enter:data[40,44] exit:data[40,44] enter:data[44,49] exit:data[44,49] enter:data[49,58] exit:data[49,58] exit:chunk-text[40,58] enter:attention-sequence[58,59] exit:attention-sequence[58,59] exit:emphasis[39,59] enter:data[59,60] exit:data[59,60] enter:data[60,65] exit:data[60,65] exit:chunk-text[34,65] exit:paragraph[34,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,105] enter:chunk-text[67,104] enter:data[67,72] exit:data[67,72] enter:emphasis[72,98] enter:attention-sequence[72,73] exit:attention-sequence[72,73] enter:chunk-text[73,97] enter:data[73,77] exit:data[73,77] enter:label-image[77,93] enter:label-marker[77,78] exit:label-marker[77,78] enter:label-link[78,83] enter:label-marker[78,79] exit:label-marker[78,79] enter:label-text[79,82] enter:chunk-text[79,82] enter:data[79,82] exit:data[79,82] exit:chunk-text[79,82] exit:label-text[79,82] enter:label-marker[82,83] exit:label-marker[82,83] exit:label-link[78,83] enter:resource[83,93] enter:resource-destination[84,92] exit:resource-destination[84,92] exit:resource[83,93] exit:label-image[77,93] enter:data[93,97] exit:data[93,97] exit:chunk-text[73,97] enter:attention-sequence[97,98] exit:attention-sequence[97,98] exit:emphasis[72,98] enter:data[98,99] exit:data[98,99] enter:data[99,104] exit:data[99,104] exit:chunk-text[67,104] exit:paragraph[67,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:paragraph[106,123] enter:chunk-text[106,122] enter:emphasis[106,116] enter:attention-sequence[106,107] exit:attention-sequence[106,107] enter:chunk-text[107,115] enter:data[107,111] exit:data[107,111] enter:data[111,115] exit:data[111,115] exit:chunk-text[107,115] enter:attention-sequence[115,116] exit:attention-sequence[115,116] exit:emphasis[106,116] enter:data[116,117] exit:data[116,117] enter:data[117,122] exit:data[117,122] exit:chunk-text[106,122] exit:paragraph[106,123] enter:line-ending-blank[123,124] exit:line-ending-blank[123,124] enter:paragraph[124,136] enter:chunk-text[124,135] enter:data[124,135] exit:data[124,135] exit:chunk-text[124,135] exit:paragraph[124,136] end=136
```

## parses: tree

```
Root[0,136]
  children[0]: Paragraph[0,33]
    children[0]: Text[0,5] value="[foo "
    children[1]: Emphasis[5,26]
      children[0]: Text[6,10] value="bar "
      children[1]: Link[10,21] url[16,20]
        children: Text[11,14] value="baz"
      children[2]: Text[21,25] value=" qux"
    children[2]: Text[26,27] value="]"
    children[3]: LinkReference[27,32] name="ref" value="ref"
      children: Text[28,31] value="ref"
  children[1]: Paragraph[34,66]
    children[0]: Text[34,39] value="[foo "
    children[1]: Emphasis[39,59] underscore
      children[0]: Text[40,44] value="bar "
      children[1]: LinkReference[44,54] name="ref" value="ref"
        children: Text[45,48] value="baz"
      children[2]: Text[54,58] value=" qux"
    children[2]: Text[59,60] value="]"
    children[3]: LinkReference[60,65] name="ref" value="ref"
      children: Text[61,64] value="ref"
  children[2]: Paragraph[67,105]
    children: LinkReference[67,104] name="ref" value="ref"
      children[0]: Text[68,72] value="foo "
      children[1]: Emphasis[72,98]
        children[0]: Text[73,77] value="bar "
        children[1]: Image[77,93] url[84,92]
          children: Text[79,82] value="baz"
        children[2]: Text[93,97] value=" qux"
  children[3]: Paragraph[106,123]
    children[0]: Text[106,111] value="*foo "
    children[1]: LinkReference[111,122] name="ref" value="ref"
      children: Text[112,116] value="bar*"
  children[4]: Definition[124,136] name="ref" value="ref" url[131,135]
```

## prints {"mode":"beautify"}: code

```
[foo *bar [baz](/url) qux*][ref]

[foo _bar [baz][ref] qux_][ref]

[foo *bar ![baz](/img.png) qux*][ref]

*foo [bar*][ref]

[ref]: /uri
```

## prints {"mode":"copy"}: code

```
[foo *bar [baz](/url) qux*][ref]

[foo _bar [baz][ref] qux_][ref]

[foo *bar ![baz](/img.png) qux*][ref]

*foo [bar*][ref]

[ref]: /uri

```
