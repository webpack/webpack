## tokenizes: tokens

```
enter:paragraph[0,97] enter:chunk-text[0,96] enter:data[0,40] exit:data[0,40] enter:emphasis[40,45] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[40,45] enter:data[45,55] exit:data[45,55] enter:strong[55,62] enter:attention-sequence[55,57] exit:attention-sequence[55,57] enter:chunk-text[57,60] enter:data[57,60] exit:data[57,60] exit:chunk-text[57,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[55,62] enter:data[62,66] exit:data[62,66] enter:data[66,83] exit:data[66,83] enter:link[83,96] enter:label-link[83,89] enter:label-marker[83,84] exit:label-marker[83,84] enter:label-text[84,88] enter:chunk-text[84,88] enter:data[84,88] exit:data[84,88] exit:chunk-text[84,88] exit:label-text[84,88] enter:label-marker[88,89] exit:label-marker[88,89] exit:label-link[83,89] enter:resource[89,96] enter:resource-destination[90,95] exit:resource-destination[90,95] exit:resource[89,96] exit:link[83,96] exit:chunk-text[0,96] exit:paragraph[0,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,110] enter:chunk-text[98,109] enter:data[98,109] exit:data[98,109] exit:chunk-text[98,109] exit:paragraph[98,110] end=110
```

## parses: tree

```
Root[0,110]
  children[0]: Paragraph[0,97]
    children[0]: Text[0,19] value="Column 1 | Column 2"
    children[1]: Text[19,20] value="\n"
    children[2]: Text[20,39] value="---------|---------"
    children[3]: Text[39,40] value="\n"
    children[4]: Emphasis[40,45]
      children: Text[41,44] value="foo"
    children[5]: Text[45,54] value="    | bar"
    children[6]: Text[54,55] value="\n"
    children[7]: Strong[55,62]
      children: Text[57,60] value="baz"
    children[8]: Text[62,66] value="  | "
    children[9]: LinkReference[66,71] name="qux" value="qux"
      children: Text[67,70] value="qux"
    children[10]: Text[71,72] value="\n"
    children[11]: Text[72,83] value="quux     | "
    children[12]: Link[83,96] url[90,95]
      children: Text[84,88] value="quuz"
  children[1]: Definition[98,110] name="qux" value="qux" url[105,109]
```

## prints {"mode":"beautify"}: code

```
Column 1 | Column 2
---------|---------
*foo*    | bar
**baz**  | [qux]
quux     | [quuz](/url2)

[qux]: /url
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Column 1 | Column 2 |
| --- | --- |
| *foo* | bar |
| **baz** | [qux] |
| quux | [quuz](/url2) |

[qux]: /url
```

## prints {"mode":"copy"}: code

```
Column 1 | Column 2
---------|---------
*foo*    | bar
**baz**  | [qux]
quux     | [quuz](/url2)

[qux]: /url

```
