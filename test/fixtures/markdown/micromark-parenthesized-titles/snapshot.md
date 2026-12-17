## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,28] enter:chunk-text[14,27] enter:data[14,15] exit:data[14,15] enter:data[15,27] exit:data[15,27] exit:chunk-text[14,27] exit:paragraph[14,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,43] enter:chunk-text[29,42] enter:link[29,42] enter:label-link[29,32] enter:label-marker[29,30] exit:label-marker[29,30] enter:label-text[30,31] enter:chunk-text[30,31] enter:data[30,31] exit:data[30,31] exit:chunk-text[30,31] exit:label-text[30,31] enter:label-marker[31,32] exit:label-marker[31,32] exit:label-link[29,32] enter:resource[32,42] enter:resource-destination[33,34] exit:resource-destination[33,34] enter:resource-title[36,40] exit:resource-title[36,40] exit:resource[32,42] exit:link[29,42] exit:chunk-text[29,42] exit:paragraph[29,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,57] enter:chunk-text[44,56] enter:link[44,56] enter:label-link[44,47] enter:label-marker[44,45] exit:label-marker[44,45] enter:label-text[45,46] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] exit:label-text[45,46] enter:label-marker[46,47] exit:label-marker[46,47] exit:label-link[44,47] enter:resource[47,56] enter:resource-destination[48,49] exit:resource-destination[48,49] enter:resource-title[51,54] exit:resource-title[51,54] exit:resource[47,56] exit:link[44,56] exit:chunk-text[44,56] exit:paragraph[44,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,90] enter:chunk-text[58,89] enter:data[58,89] exit:data[58,89] exit:chunk-text[58,89] exit:paragraph[58,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:paragraph[91,101] enter:chunk-text[91,100] enter:data[91,100] exit:data[91,100] exit:chunk-text[91,100] exit:paragraph[91,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,135] enter:chunk-text[102,134] enter:data[102,123] exit:data[102,123] enter:character-escape[123,125] exit:character-escape[123,125] enter:data[125,131] exit:data[125,131] enter:character-escape[131,133] exit:character-escape[131,133] enter:data[133,134] exit:data[133,134] exit:chunk-text[102,134] exit:paragraph[102,135] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:paragraph[136,144] enter:chunk-text[136,143] enter:data[136,143] exit:data[136,143] exit:chunk-text[136,143] exit:paragraph[136,144] enter:line-ending-blank[144,145] exit:line-ending-blank[144,145] enter:block-quote[145,193] enter:block-quote-prefix[145,147] exit:block-quote-prefix[145,147] enter:chunk-text[147,168] enter:data[147,168] exit:data[147,168] exit:chunk-text[147,168] enter:block-quote-prefix[169,171] exit:block-quote-prefix[169,171] enter:chunk-text[171,179] enter:data[171,179] exit:data[171,179] exit:chunk-text[171,179] enter:block-quote-prefix[180,181] exit:block-quote-prefix[180,181] enter:block-quote-prefix[182,184] exit:block-quote-prefix[182,184] enter:chunk-text[184,192] enter:data[184,192] exit:data[184,192] exit:chunk-text[184,192] exit:block-quote[145,193] end=193
```

## parses: tree

```
Root[0,193]
  children[0]: Paragraph[0,13]
    children: Text[0,12] value="[a](b (c(d))"
  children[1]: Paragraph[14,28]
    children: Text[14,27] value="![a](b (c(d))"
  children[2]: Paragraph[29,43]
    children: Link[29,42] url[33,34] title[36,40]
      children: Text[30,31] value="a"
  children[3]: Paragraph[44,57]
    children: Link[44,56] url[48,49] title[51,54]
      children: Text[45,46] value="a"
  children[4]: Paragraph[58,90]
    children[0]: Text[58,80] value="[invalid]: /url (first"
    children[1]: Text[80,81] value="\n"
    children[2]: Text[81,89] value="(second)"
  children[5]: Paragraph[91,101]
    children: Text[91,100] value="[invalid]"
  children[6]: Definition[102,135] name="valid" value="valid" url[111,115] title[117,133]
  children[7]: Paragraph[136,144]
    children: LinkReference[136,143] name="valid" value="valid"
      children: Text[137,142] value="valid"
  children[8]: Blockquote[145,193]
    children[0]: Paragraph[147,180]
      children[0]: Text[147,168] value="[quoted]: /url (first"
      children[1]: Text[168,169] value="\n"
      children[2]: Text[171,179] value="(second)"
    children[1]: Paragraph[184,193]
      children: Text[184,192] value="[quoted]"
```

## prints {"mode":"beautify"}: code

```
[a](b (c(d))

![a](b (c(d))

[a](b "c(d")

[a](b "c(d")

[invalid]: /url (first
(second)

[invalid]

[valid]: /url "first&#10;(second)"

[valid]

> [quoted]: /url (first
> (second)
>
> [quoted]
```

## prints {"mode":"copy"}: code

```
[a](b (c(d))

![a](b (c(d))

[a](b (c\(d))

[a](b "c(d")

[invalid]: /url (first
(second)

[invalid]

[valid]: /url (first
\(second\))

[valid]

> [quoted]: /url (first
> (second)
>
> [quoted]

```
