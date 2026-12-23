## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,6] exit:data[0,6] enter:html-text[6,9] exit:html-text[6,9] enter:data[9,10] exit:data[9,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,23] enter:chunk-text[12,22] enter:data[12,16] exit:data[12,16] enter:html-text[16,19] exit:html-text[16,19] enter:data[19,22] exit:data[19,22] exit:chunk-text[12,22] exit:paragraph[12,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,34] enter:chunk-text[24,33] enter:data[24,28] exit:data[24,28] enter:html-text[28,31] exit:html-text[28,31] enter:data[31,33] exit:data[31,33] exit:chunk-text[24,33] exit:paragraph[24,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,47] enter:chunk-text[35,46] enter:data[35,36] exit:data[35,36] enter:data[36,42] exit:data[36,42] enter:html-text[42,45] exit:html-text[42,45] enter:data[45,46] exit:data[45,46] exit:chunk-text[35,46] exit:paragraph[35,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,64] enter:chunk-text[48,63] enter:link[48,63] enter:label-link[48,51] enter:label-marker[48,49] exit:label-marker[48,49] enter:label-text[49,50] enter:chunk-text[49,50] enter:data[49,50] exit:data[49,50] exit:chunk-text[49,50] exit:label-text[49,50] enter:label-marker[50,51] exit:label-marker[50,51] exit:label-link[48,51] enter:resource[51,63] enter:resource-destination[53,57] exit:resource-destination[53,57] enter:resource-title[60,61] exit:resource-title[60,61] exit:resource[51,63] exit:link[48,63] exit:chunk-text[48,63] exit:paragraph[48,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:paragraph[65,76] enter:chunk-text[65,75] enter:data[65,72] exit:data[65,72] enter:html-text[72,75] exit:html-text[72,75] exit:chunk-text[65,75] exit:paragraph[65,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,81] enter:chunk-text[77,80] enter:data[77,80] exit:data[77,80] exit:chunk-text[77,80] exit:paragraph[77,81] end=81
```

## parses: tree

```
Root[0,81]
  children[0]: Paragraph[0,11]
    children[0]: Text[0,6] value="[a](<b"
    children[1]: Html[6,9] value="<c>"
    children[2]: Text[9,10] value=")"
  children[1]: Paragraph[12,23]
    children[0]: Text[12,16] value="[a]("
    children[1]: Html[16,19] value="<b>"
    children[2]: Text[19,22] value="c>)"
  children[2]: Paragraph[24,34]
    children[0]: Text[24,28] value="[a]("
    children[1]: Html[28,31] value="<b>"
    children[2]: Text[31,33] value=">)"
  children[3]: Paragraph[35,47]
    children[0]: Text[35,42] value="![i](<x"
    children[1]: Html[42,45] value="<y>"
    children[2]: Text[45,46] value=")"
  children[4]: Paragraph[48,64]
    children: Link[48,63] url[53,57] title[60,61]
      children: Text[49,50] value="a"
  children[5]: Paragraph[65,76]
    children[0]: Text[65,72] value="[r]: <x"
    children[1]: Html[72,75] value="<y>"
  children[6]: Paragraph[77,81]
    children: Text[77,80] value="[r]"
```

## prints {"mode":"beautify"}: code

```
[a](<b<c>)

[a](<b>c>)

[a](<b>>)

![i](<x<y>)

[a](b\<c "t")

[r]: <x<y>

[r]

```

## prints {"mode":"copy"}: code

```
[a](<b<c>)

[a](<b>c>)

[a](<b>>)

![i](<x<y>)

[a](<b\<c> "t")

[r]: <x<y>

[r]

```
