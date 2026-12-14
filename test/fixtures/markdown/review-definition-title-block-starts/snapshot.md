## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:atx-heading[17,27] enter:atx-heading-sequence[17,18] exit:atx-heading-sequence[17,18] enter:atx-heading-text[19,26] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] exit:atx-heading-text[19,26] exit:atx-heading[17,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,32] enter:chunk-text[28,31] enter:data[28,31] exit:data[28,31] exit:chunk-text[28,31] exit:paragraph[28,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,50] enter:chunk-text[33,49] enter:data[33,49] exit:data[33,49] exit:chunk-text[33,49] exit:paragraph[33,50] enter:list-ordered[50,61] enter:list-item[50,61] enter:list-item-prefix[50,52] enter:list-item-value[50,51] exit:list-item-value[50,51] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[50,52] enter:chunk-text[53,60] enter:data[53,60] exit:data[53,60] exit:chunk-text[53,60] exit:list-item[50,61] exit:list-ordered[50,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:paragraph[62,66] enter:chunk-text[62,65] enter:data[62,65] exit:data[62,65] exit:chunk-text[62,65] exit:paragraph[62,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,84] enter:chunk-text[67,83] enter:data[67,83] exit:data[67,83] exit:chunk-text[67,83] exit:paragraph[67,84] enter:list-ordered[84,95] enter:list-item[84,95] enter:list-item-prefix[84,86] enter:list-item-value[84,85] exit:list-item-value[84,85] enter:list-item-marker[85,86] exit:list-item-marker[85,86] exit:list-item-prefix[84,86] enter:chunk-text[87,94] enter:data[87,94] exit:data[87,94] exit:chunk-text[87,94] exit:list-item[84,95] exit:list-ordered[84,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:paragraph[96,100] enter:chunk-text[96,99] enter:data[96,99] exit:data[96,99] exit:chunk-text[96,99] exit:paragraph[96,100] end=100
```

## parses: tree

```
Root[0,100]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="[a]: /url \"first"
  children[1]: Heading[17,27] value=1
    children: Text[19,26] value="second\""
  children[2]: Paragraph[28,32]
    children: Text[28,31] value="[a]"
  children[3]: Definition[33,61] name="b" value="b" url[38,42] title[44,59]
  children[4]: Paragraph[62,66]
    children: LinkReference[62,65] name="b" value="b"
      children: Text[63,64] value="b"
  children[5]: Paragraph[67,84]
    children: Text[67,83] value="[c]: /url \"first"
  children[6]: List[84,95] value=1 ordered
    children: ListItem[84,95]
      children: Paragraph[87,95]
        children: Text[87,94] value="second\""
  children[7]: Paragraph[96,100]
    children: Text[96,99] value="[c]"
```

## prints {"mode":"beautify"}: code

```
[a]: /url "first

# second"

[a]

[b]: /url "first&#10;2. second"

[b]

[c]: /url "first

1. second"

[c]
```

## prints {"mode":"copy"}: code

```
[a]: /url "first
# second"

[a]

[b]: /url "first
2. second"

[b]

[c]: /url "first
1. second"

[c]

```
