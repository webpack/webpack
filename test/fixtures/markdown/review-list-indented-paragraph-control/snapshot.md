## tokenizes: tokens

```
enter:list-unordered[0,45] enter:list-item[0,45] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:chunk-text[14,44] enter:data[14,18] exit:data[14,18] enter:html-text[18,21] exit:html-text[18,21] enter:emphasis[21,27] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,26] enter:data[22,26] exit:data[22,26] exit:chunk-text[22,26] enter:attention-sequence[26,27] exit:attention-sequence[26,27] exit:emphasis[21,27] enter:data[27,28] exit:data[27,28] enter:link[28,40] enter:label-link[28,34] enter:label-marker[28,29] exit:label-marker[28,29] enter:label-text[29,33] enter:chunk-text[29,33] enter:data[29,33] exit:data[29,33] exit:chunk-text[29,33] exit:label-text[29,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[28,34] enter:resource[34,40] enter:resource-destination[35,39] exit:resource-destination[35,39] exit:resource[34,40] exit:link[28,40] enter:html-text[40,44] exit:html-text[40,44] exit:chunk-text[14,44] exit:list-item[0,45] exit:list-unordered[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:list-ordered[46,93] enter:list-item[46,93] enter:list-item-prefix[46,48] enter:list-item-value[46,47] exit:list-item-value[46,47] enter:list-item-marker[47,48] exit:list-item-marker[47,48] exit:list-item-prefix[46,48] enter:chunk-text[49,58] enter:data[49,58] exit:data[49,58] exit:chunk-text[49,58] enter:chunk-text[62,92] enter:data[62,66] exit:data[62,66] enter:html-text[66,69] exit:html-text[66,69] enter:emphasis[69,75] enter:attention-sequence[69,70] exit:attention-sequence[69,70] enter:chunk-text[70,74] enter:data[70,74] exit:data[70,74] exit:chunk-text[70,74] enter:attention-sequence[74,75] exit:attention-sequence[74,75] exit:emphasis[69,75] enter:data[75,76] exit:data[75,76] enter:link[76,88] enter:label-link[76,82] enter:label-marker[76,77] exit:label-marker[76,77] enter:label-text[77,81] enter:chunk-text[77,81] enter:data[77,81] exit:data[77,81] exit:chunk-text[77,81] exit:label-text[77,81] enter:label-marker[81,82] exit:label-marker[81,82] exit:label-link[76,82] enter:resource[82,88] enter:resource-destination[83,87] exit:resource-destination[83,87] exit:resource[82,88] exit:link[76,88] enter:html-text[88,92] exit:html-text[88,92] exit:chunk-text[62,92] exit:list-item[46,93] exit:list-ordered[46,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:list-unordered[94,136] enter:list-item[94,136] enter:list-item-prefix[94,95] enter:list-item-marker[94,95] exit:list-item-marker[94,95] exit:list-item-prefix[94,95] enter:chunk-text[96,105] enter:data[96,105] exit:data[96,105] exit:chunk-text[96,105] enter:chunk-text[106,135] enter:data[106,109] exit:data[106,109] enter:html-text[109,112] exit:html-text[109,112] enter:emphasis[112,118] enter:attention-sequence[112,113] exit:attention-sequence[112,113] enter:chunk-text[113,117] enter:data[113,117] exit:data[113,117] exit:chunk-text[113,117] enter:attention-sequence[117,118] exit:attention-sequence[117,118] exit:emphasis[112,118] enter:data[118,119] exit:data[118,119] enter:link[119,131] enter:label-link[119,125] enter:label-marker[119,120] exit:label-marker[119,120] enter:label-text[120,124] enter:chunk-text[120,124] enter:data[120,124] exit:data[120,124] exit:chunk-text[120,124] exit:label-text[120,124] enter:label-marker[124,125] exit:label-marker[124,125] exit:label-link[119,125] enter:resource[125,131] enter:resource-destination[126,130] exit:resource-destination[126,130] exit:resource[125,131] exit:link[119,131] enter:html-text[131,135] exit:html-text[131,135] exit:chunk-text[106,135] exit:list-item[94,136] exit:list-unordered[94,136] end=136
```

## parses: tree

```
Root[0,136]
  children[0]: List[0,45]
    children: ListItem[0,45]
      children: Paragraph[2,45]
        children[0]: Text[2,11] value="paragraph"
        children[1]: Text[11,12] value="\n"
        children[2]: Html[18,21] value="<b>"
        children[3]: Emphasis[21,27]
          children: Text[22,26] value="text"
        children[4]: Text[27,28] value=" "
        children[5]: Link[28,40] url[35,39]
          children: Text[29,33] value="link"
        children[6]: Html[40,44] value="</b>"
  children[1]: List[46,93] value=1 ordered
    children: ListItem[46,93]
      children: Paragraph[49,93]
        children[0]: Text[49,58] value="paragraph"
        children[1]: Text[58,59] value="\n"
        children[2]: Html[66,69] value="<b>"
        children[3]: Emphasis[69,75]
          children: Text[70,74] value="text"
        children[4]: Text[75,76] value=" "
        children[5]: Link[76,88] url[83,87]
          children: Text[77,81] value="link"
        children[6]: Html[88,92] value="</b>"
  children[2]: List[94,136]
    children: ListItem[94,136]
      children: Paragraph[96,136]
        children[0]: Text[96,105] value="paragraph"
        children[1]: Text[105,106] value="\n"
        children[2]: Html[109,112] value="<b>"
        children[3]: Emphasis[112,118]
          children: Text[113,117] value="text"
        children[4]: Text[118,119] value=" "
        children[5]: Link[119,131] url[126,130]
          children: Text[120,124] value="link"
        children[6]: Html[131,135] value="</b>"
```

## prints {"mode":"beautify"}: code

```
- paragraph
  <b>*text* [link](/url)</b>

1. paragraph
   <b>*text* [link](/url)</b>

- paragraph
  <b>*text* [link](/url)</b>

```

## prints {"mode":"copy"}: code

```
- paragraph
      <b>*text* [link](/url)</b>

1. paragraph
       <b>*text* [link](/url)</b>

- paragraph
	  <b>*text* [link](/url)</b>

```
