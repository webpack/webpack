## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:emphasis[0,51] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,50] enter:link[1,50] enter:label-link[1,14] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,13] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] exit:label-text[2,13] enter:label-marker[13,14] exit:label-marker[13,14] exit:label-link[1,14] enter:resource[14,50] enter:resource-destination[15,49] exit:resource-destination[15,49] exit:resource[14,50] exit:link[1,50] exit:chunk-text[1,50] enter:attention-sequence[50,51] exit:attention-sequence[50,51] exit:emphasis[0,51] exit:chunk-text[0,51] exit:paragraph[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:thematic-break[53,57] exit:thematic-break[53,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,110] enter:chunk-text[58,109] enter:emphasis[58,77] enter:attention-sequence[58,59] exit:attention-sequence[58,59] enter:chunk-text[59,76] enter:data[59,76] exit:data[59,76] exit:chunk-text[59,76] enter:attention-sequence[76,77] exit:attention-sequence[76,77] exit:emphasis[58,77] enter:data[77,81] exit:data[77,81] enter:emphasis[81,92] enter:attention-sequence[81,82] exit:attention-sequence[81,82] enter:chunk-text[82,91] enter:data[82,91] exit:data[82,91] exit:chunk-text[82,91] enter:attention-sequence[91,92] exit:attention-sequence[91,92] exit:emphasis[81,92] enter:data[92,103] exit:data[92,103] enter:emphasis[103,109] enter:attention-sequence[103,104] exit:attention-sequence[103,104] enter:chunk-text[104,108] enter:data[104,108] exit:data[104,108] exit:chunk-text[104,108] enter:attention-sequence[108,109] exit:attention-sequence[108,109] exit:emphasis[103,109] exit:chunk-text[58,109] exit:paragraph[58,110] end=110
```

## parses: tree

```
Root[0,110]
  children[0]: Paragraph[0,52]
    children: Emphasis[0,51]
      children: Link[1,50] url[15,49]
        children: Text[2,13] value="Italic link"
  children[1]: ThematicBreak[53,57]
  children[2]: Paragraph[58,110]
    children[0]: Emphasis[58,104] underscore
      children: Text[59,103] value="[Italic link](../_link_including_underscores"
    children[1]: Text[104,109] value=".md)_"
```

## prints {"mode":"beautify"}: code

```
*[Italic link](../_link_including_underscores_.md)*

---

_[Italic link](../_link_including_underscores_.md)_
```
