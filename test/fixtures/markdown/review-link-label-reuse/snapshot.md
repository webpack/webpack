## tokenizes: tokens

```
enter:paragraph[0,45] enter:chunk-text[0,44] enter:data[0,6] exit:data[0,6] enter:link[6,44] enter:label-link[6,28] enter:label-marker[6,7] exit:label-marker[6,7] enter:label-text[7,27] enter:chunk-text[7,27] enter:label-image[7,27] enter:label-marker[7,8] exit:label-marker[7,8] enter:label-link[8,15] enter:label-marker[8,9] exit:label-marker[8,9] enter:label-text[9,14] enter:chunk-text[9,14] enter:data[9,14] exit:data[9,14] exit:chunk-text[9,14] exit:label-text[9,14] enter:label-marker[14,15] exit:label-marker[14,15] exit:label-link[8,15] enter:resource[15,27] enter:resource-destination[16,26] exit:resource-destination[16,26] exit:resource[15,27] exit:label-image[7,27] exit:chunk-text[7,27] exit:label-text[7,27] enter:label-marker[27,28] exit:label-marker[27,28] exit:label-link[6,28] enter:resource[28,44] enter:resource-destination[29,35] exit:resource-destination[29,35] enter:resource-title[37,42] exit:resource-title[37,42] exit:resource[28,44] exit:link[6,44] exit:chunk-text[0,44] exit:paragraph[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,71] enter:chunk-text[46,70] enter:data[46,51] exit:data[46,51] enter:data[51,52] exit:data[51,52] enter:emphasis[52,61] enter:attention-sequence[52,53] exit:attention-sequence[52,53] enter:chunk-text[53,60] enter:data[53,55] exit:data[53,55] enter:code-text[55,58] enter:code-text-sequence[55,56] exit:code-text-sequence[55,56] enter:code-text-data[56,57] exit:code-text-data[56,57] enter:code-text-sequence[57,58] exit:code-text-sequence[57,58] exit:code-text[55,58] enter:data[58,60] exit:data[58,60] exit:chunk-text[53,60] enter:attention-sequence[60,61] exit:attention-sequence[60,61] exit:emphasis[52,61] enter:data[61,62] exit:data[61,62] enter:data[62,70] exit:data[62,70] exit:chunk-text[46,70] exit:paragraph[46,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,117] enter:chunk-text[72,116] enter:data[72,79] exit:data[72,79] enter:link[79,110] enter:label-link[79,102] enter:label-marker[79,80] exit:label-marker[79,80] enter:label-text[80,101] enter:chunk-text[80,101] enter:data[80,86] exit:data[80,86] enter:link[86,101] enter:label-link[86,93] enter:label-marker[86,87] exit:label-marker[86,87] enter:label-text[87,92] enter:chunk-text[87,92] enter:data[87,92] exit:data[87,92] exit:chunk-text[87,92] exit:label-text[87,92] enter:label-marker[92,93] exit:label-marker[92,93] exit:label-link[86,93] enter:resource[93,101] enter:resource-destination[94,100] exit:resource-destination[94,100] exit:resource[93,101] exit:link[86,101] exit:chunk-text[80,101] exit:label-text[80,101] enter:label-marker[101,102] exit:label-marker[101,102] exit:label-link[79,102] enter:resource[102,110] enter:resource-destination[103,109] exit:resource-destination[103,109] exit:resource[102,110] exit:link[79,110] enter:data[110,116] exit:data[110,116] exit:chunk-text[72,116] exit:paragraph[72,117] enter:line-ending-blank[117,118] exit:line-ending-blank[117,118] enter:paragraph[118,162] enter:chunk-text[118,161] enter:emphasis[118,161] enter:attention-sequence[118,119] exit:attention-sequence[118,119] enter:chunk-text[119,160] enter:link[119,160] enter:label-link[119,150] enter:label-marker[119,120] exit:label-marker[119,120] enter:label-text[120,149] enter:chunk-text[120,149] enter:data[120,126] exit:data[120,126] enter:data[126,149] exit:data[126,149] exit:chunk-text[120,149] exit:label-text[120,149] enter:label-marker[149,150] exit:label-marker[149,150] exit:label-link[119,150] enter:resource[150,160] enter:resource-destination[151,159] exit:resource-destination[151,159] exit:resource[150,160] exit:link[119,160] exit:chunk-text[119,160] enter:attention-sequence[160,161] exit:attention-sequence[160,161] exit:emphasis[118,161] exit:chunk-text[118,161] exit:paragraph[118,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:paragraph[163,179] enter:chunk-text[163,178] enter:data[163,178] exit:data[163,178] exit:chunk-text[163,178] exit:paragraph[163,179] end=179
```

## parses: tree

```
Root[0,179]
  children[0]: Paragraph[0,45]
    children[0]: Text[0,6] value="Intro "
    children[1]: Link[6,44] url[29,35] title[37,42]
      children: Image[7,27] url[16,26]
        children: Text[9,14] value="badge"
  children[1]: Paragraph[46,71]
    children[0]: Text[46,51] value="Keep "
    children[1]: LinkReference[51,69] name="guide" value="guide"
      children: Emphasis[52,61]
        children[0]: Text[53,55] value="a "
        children[1]: InlineCode[55,58] value="["
        children[2]: Text[58,60] value=" b"
    children[2]: Text[69,70] value="."
  children[2]: Paragraph[72,117]
    children[0]: Text[72,86] value="Reject [outer "
    children[1]: Link[86,101] url[94,100]
      children: Text[87,92] value="inner"
    children[2]: Text[101,116] value="](/outer) tail."
  children[3]: Paragraph[118,162]
    children: Emphasis[118,161]
      children: Link[119,160] url[151,159]
        children: Text[120,149] value="label [without a destination]"
  children[4]: Definition[163,179] name="guide" value="guide" url[172,178]
```

## prints {"mode":"beautify"}: code

```
Intro [![badge](/badge.svg)](/guide "Guide")

Keep [*a `[` b*][guide].

Reject [outer [inner](/inner)](/outer) tail.

*[label [without a destination]](/wrapped)*

[guide]: /guide
```

## prints {"mode":"copy"}: code

```
Intro [![badge](/badge.svg)](/guide "Guide")

Keep [*a `[` b*][guide].

Reject [outer [inner](/inner)](/outer) tail.

*[label [without a destination]](/wrapped)*

[guide]: /guide

```
