## tokenizes: tokens

```
enter:list-unordered[0,32] enter:list-item[0,32] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,31] enter:data[2,31] exit:data[2,31] exit:chunk-text[2,31] exit:list-item[0,32] exit:list-unordered[0,32] enter:thematic-break[32,38] exit:thematic-break[32,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:list-ordered[39,62] enter:list-item[39,62] enter:list-item-prefix[39,41] enter:list-item-value[39,40] exit:list-item-value[39,40] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[39,41] enter:chunk-text[42,61] enter:data[42,61] exit:data[42,61] exit:chunk-text[42,61] exit:list-item[39,62] exit:list-ordered[39,62] enter:list-unordered[62,84] enter:list-item[62,84] enter:list-item-prefix[62,63] enter:list-item-marker[62,63] exit:list-item-marker[62,63] exit:list-item-prefix[62,63] enter:chunk-text[64,83] enter:data[64,83] exit:data[64,83] exit:chunk-text[64,83] exit:list-item[62,84] exit:list-unordered[62,84] enter:list-unordered[84,98] enter:list-item[84,98] enter:list-item-prefix[84,85] enter:list-item-marker[84,85] exit:list-item-marker[84,85] exit:list-item-prefix[84,85] enter:chunk-text[86,97] enter:data[86,97] exit:data[86,97] exit:chunk-text[86,97] exit:list-item[84,98] exit:list-unordered[84,98] enter:thematic-break[98,104] exit:thematic-break[98,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,124] enter:chunk-text[105,123] enter:html-text[105,108] exit:html-text[105,108] enter:data[108,119] exit:data[108,119] enter:html-text[119,123] exit:html-text[119,123] exit:chunk-text[105,123] exit:paragraph[105,124] enter:list-unordered[124,171] enter:list-item[124,171] enter:list-item-prefix[124,125] enter:list-item-marker[124,125] exit:list-item-marker[124,125] exit:list-item-prefix[124,125] enter:chunk-text[126,170] enter:data[126,170] exit:data[126,170] exit:chunk-text[126,170] exit:list-item[124,171] exit:list-unordered[124,171] enter:thematic-break[171,177] exit:thematic-break[171,177] enter:line-ending-blank[177,178] exit:line-ending-blank[177,178] enter:paragraph[178,203] enter:chunk-text[178,202] enter:link[178,202] enter:label-link[178,190] enter:label-marker[178,179] exit:label-marker[178,179] enter:label-text[179,189] enter:chunk-text[179,189] enter:data[179,189] exit:data[179,189] exit:chunk-text[179,189] exit:label-text[179,189] enter:label-marker[189,190] exit:label-marker[189,190] exit:label-link[178,190] enter:resource[190,202] enter:resource-destination[191,201] exit:resource-destination[191,201] exit:resource[190,202] exit:link[178,202] exit:chunk-text[178,202] exit:paragraph[178,203] enter:list-unordered[203,237] enter:list-item[203,227] enter:list-item-prefix[203,204] enter:list-item-marker[203,204] exit:list-item-marker[203,204] exit:list-item-prefix[203,204] enter:chunk-text[205,226] enter:data[205,226] exit:data[205,226] exit:chunk-text[205,226] exit:list-item[203,227] enter:list-item[227,237] enter:list-item-prefix[227,228] enter:list-item-marker[227,228] exit:list-item-marker[227,228] exit:list-item-prefix[227,228] enter:chunk-text[229,236] enter:data[229,236] exit:data[229,236] exit:chunk-text[229,236] exit:list-item[227,237] exit:list-unordered[203,237] enter:thematic-break[237,243] exit:thematic-break[237,243] enter:line-ending-blank[243,244] exit:line-ending-blank[243,244] enter:setext-heading[244,288] enter:chunk-text[244,281] enter:html-text[244,247] exit:html-text[244,247] enter:data[247,254] exit:data[247,254] enter:html-text[254,258] exit:html-text[254,258] enter:data[258,281] exit:data[258,281] exit:chunk-text[244,281] enter:setext-heading-line[282,288] exit:setext-heading-line[282,288] exit:setext-heading[244,288] enter:line-ending-blank[288,289] exit:line-ending-blank[288,289] enter:setext-heading[289,334] enter:chunk-text[289,327] enter:html-text[289,292] exit:html-text[289,292] enter:data[292,299] exit:data[292,299] enter:html-text[299,303] exit:html-text[299,303] enter:data[303,327] exit:data[303,327] exit:chunk-text[289,327] enter:setext-heading-line[328,334] exit:setext-heading-line[328,334] exit:setext-heading[289,334] end=334
```

## parses: tree

```
Root[0,334]
  children[0]: List[0,32]
    children: ListItem[0,32]
      children: Paragraph[2,32]
        children: Text[2,31] value="this is a list, not a heading"
  children[1]: ThematicBreak[32,38]
  children[2]: List[39,62] value=1 ordered
    children: ListItem[39,62]
      children: Paragraph[42,62]
        children: Text[42,61] value="this is also a list"
  children[3]: List[62,84]
    children: ListItem[62,84]
      children: Paragraph[64,84]
        children: Text[64,83] value="it should be a list"
  children[4]: List[84,98]
    children: ListItem[84,98]
      children: Paragraph[86,98]
        children: Text[86,97] value="not heading"
  children[5]: ThematicBreak[98,104]
  children[6]: Paragraph[105,124]
    children[0]: Html[105,108] value="<s>"
    children[1]: Text[108,119] value="not heading"
    children[2]: Html[119,123] value="</s>"
  children[7]: List[124,171]
    children: ListItem[124,171]
      children: Paragraph[126,171]
        children: Text[126,170] value="this is also a list, not a multiline heading"
  children[8]: ThematicBreak[171,177]
  children[9]: Paragraph[178,203]
    children: Link[178,202] url[191,201]
      children: Text[179,189] value="click here"
  children[10]: List[203,237]
    children[0]: ListItem[203,227]
      children: Paragraph[205,227]
        children: Text[205,226] value="this has to be a list"
    children[1]: ListItem[227,237]
      children: Paragraph[229,237]
        children: Text[229,236] value="true..."
  children[11]: ThematicBreak[237,243]
  children[12]: Heading[244,288] value=2 setext
    children[0]: Html[244,247] value="<b>"
    children[1]: Text[247,254] value="heading"
    children[2]: Html[254,258] value="</b>"
    children[3]: Text[258,259] value="\n"
    children[4]: Text[259,281] value="-this one is a heading"
  children[13]: Heading[289,334] value=2 setext
    children[0]: Html[289,292] value="<b>"
    children[1]: Text[292,299] value="heading"
    children[2]: Html[299,303] value="</b>"
    children[3]: Text[303,327] value=" - this is a heading too"
```

## prints {"mode":"beautify"}: code

```
- this is a list, not a heading

***

1) this is also a list

* it should be a list

- not heading

***

<s>not heading</s>

- this is also a list, not a multiline heading

***

[click here](/index.jpg)

- this has to be a list
- true...

***

<b>heading</b>
-this one is a heading
---

<b>heading</b> - this is a heading too
---

```

## prints {"mode":"copy"}: code

```
- this is a list, not a heading
-----

1) this is also a list
* it should be a list
- not heading
-----

<s>not heading</s>
- this is also a list, not a multiline heading
*****

[click here](/index.jpg)
- this has to be a list
- true...
_____

<b>heading</b>
-this one is a heading
-----

<b>heading</b> - this is a heading too
-----

```
