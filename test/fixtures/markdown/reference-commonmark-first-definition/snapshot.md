## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,12] exit:data[0,12] enter:data[12,13] exit:data[12,13] enter:data[13,24] exit:data[13,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:block-quote[26,58] enter:block-quote-prefix[26,28] exit:block-quote-prefix[26,28] enter:chunk-text[28,57] enter:data[28,57] exit:data[28,57] exit:chunk-text[28,57] exit:block-quote[26,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:list-unordered[59,87] enter:list-item[59,87] enter:list-item-prefix[59,60] enter:list-item-marker[59,60] exit:list-item-marker[59,60] exit:list-item-prefix[59,60] enter:chunk-text[61,86] enter:data[61,86] exit:data[61,86] exit:chunk-text[61,86] exit:list-item[59,87] exit:list-unordered[59,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:paragraph[88,105] enter:chunk-text[88,104] enter:data[88,96] exit:data[88,96] enter:data[96,97] exit:data[96,97] enter:data[97,104] exit:data[97,104] exit:chunk-text[88,104] exit:paragraph[88,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:paragraph[106,145] enter:chunk-text[106,144] enter:data[106,121] exit:data[106,121] enter:data[121,144] exit:data[121,144] exit:chunk-text[106,144] exit:paragraph[106,145] end=145
```

## parses: tree

```
Root[0,145]
  children[0]: Paragraph[0,25]
    children[0]: LinkReference[0,11] name="link name" value="Link Name"
      children: Text[1,10] value="Link Name"
    children[1]: Text[11,12] value=" "
    children[2]: ImageReference[12,24] name="link name" value="Link Name"
      children: Text[14,23] value="Link Name"
  children[1]: Blockquote[26,58]
    children: Definition[28,58] name="link name" value="LINK   NAME" url[43,49] title[51,56]
  children[2]: List[59,87]
    children: ListItem[59,87]
      children: Definition[61,87] name="link name" value="link name" url[74,79] title[81,85]
  children[3]: Paragraph[88,105]
    children[0]: LinkReference[88,95] name="empty" value="empty"
      children: Text[89,94] value="empty"
    children[1]: Text[95,96] value=" "
    children[2]: ImageReference[96,104] name="empty" value="empty"
      children: Text[98,103] value="empty"
  children[4]: Definition[106,121] name="empty" value="empty" url[116,116] title[119,119]
  children[5]: Definition[121,145] name="empty" value="empty" url[130,136] title[138,143]
```

## prints {"mode":"beautify"}: code

```
[Link Name] ![Link Name]

> [LINK   NAME]: /first "first"

- [link name]: /last "last"

[empty] ![empty]

[empty]: <> ""

[empty]: /later "later"
```

## prints {"mode":"copy"}: code

```
[Link Name] ![Link Name]

> [LINK   NAME]: /first "first"

- [link name]: /last "last"

[empty] ![empty]

[empty]: <> ""
[empty]: /later "later"

```
