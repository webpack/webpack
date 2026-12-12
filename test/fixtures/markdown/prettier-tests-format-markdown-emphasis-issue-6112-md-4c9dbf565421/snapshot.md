## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:emphasis[0,51] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,50] enter:link[1,50] enter:label-link[1,14] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,13] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] exit:label-text[2,13] enter:label-marker[13,14] exit:label-marker[13,14] exit:label-link[1,14] enter:resource[14,50] enter:resource-destination[15,49] exit:resource-destination[15,49] exit:resource[14,50] exit:link[1,50] exit:chunk-text[1,50] enter:attention-sequence[50,51] exit:attention-sequence[50,51] exit:emphasis[0,51] exit:chunk-text[0,51] exit:paragraph[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:thematic-break[53,57] exit:thematic-break[53,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,110] enter:chunk-text[58,109] enter:emphasis[58,109] enter:attention-sequence[58,59] exit:attention-sequence[58,59] enter:chunk-text[59,108] enter:link[59,108] enter:label-link[59,72] enter:label-marker[59,60] exit:label-marker[59,60] enter:label-text[60,71] enter:chunk-text[60,71] enter:data[60,71] exit:data[60,71] exit:chunk-text[60,71] exit:label-text[60,71] enter:label-marker[71,72] exit:label-marker[71,72] exit:label-link[59,72] enter:resource[72,108] enter:resource-destination[73,107] exit:resource-destination[73,107] exit:resource[72,108] exit:link[59,108] exit:chunk-text[59,108] enter:attention-sequence[108,109] exit:attention-sequence[108,109] exit:emphasis[58,109] exit:chunk-text[58,109] exit:paragraph[58,110] end=110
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
    children: Emphasis[58,109] underscore
      children: Link[59,108] url[73,107]
        children: Text[60,71] value="Italic link"
```

## prints {"mode":"beautify"}: code

```
*[Italic link](../_link_including_underscores_.md)*

***

_[Italic link](../_link_including_underscores_.md)_
```

## prints {"mode":"copy"}: code

```
*[Italic link](../_link_including_underscores_.md)*

---

_[Italic link](../_link_including_underscores_.md)_

```
