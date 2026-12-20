## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:link[0,18] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,18] enter:resource-destination[8,8] exit:resource-destination[8,8] enter:resource-title[11,16] exit:resource-title[11,16] exit:resource[6,18] exit:link[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,31] enter:chunk-text[20,30] enter:link[20,30] enter:label-link[20,26] enter:label-marker[20,21] exit:label-marker[20,21] enter:label-text[21,25] enter:chunk-text[21,25] enter:data[21,25] exit:data[21,25] exit:chunk-text[21,25] exit:label-text[21,25] enter:label-marker[25,26] exit:label-marker[25,26] exit:label-link[20,26] enter:resource[26,30] enter:resource-destination[28,28] exit:resource-destination[28,28] exit:resource[26,30] exit:link[20,30] exit:chunk-text[20,30] exit:paragraph[20,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,41] enter:chunk-text[32,40] enter:link[32,40] enter:label-link[32,38] enter:label-marker[32,33] exit:label-marker[32,33] enter:label-text[33,37] enter:chunk-text[33,37] enter:data[33,37] exit:data[33,37] exit:chunk-text[33,37] exit:label-text[33,37] enter:label-marker[37,38] exit:label-marker[37,38] exit:label-link[32,38] enter:resource[38,40] enter:resource-destination[39,39] exit:resource-destination[39,39] exit:resource[38,40] exit:link[32,40] exit:chunk-text[32,40] exit:paragraph[32,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:thematic-break[42,46] exit:thematic-break[42,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,67] enter:chunk-text[47,66] enter:label-image[47,66] enter:label-marker[47,48] exit:label-marker[47,48] enter:label-link[48,54] enter:label-marker[48,49] exit:label-marker[48,49] enter:label-text[49,53] enter:chunk-text[49,53] enter:data[49,53] exit:data[49,53] exit:chunk-text[49,53] exit:label-text[49,53] enter:label-marker[53,54] exit:label-marker[53,54] exit:label-link[48,54] enter:resource[54,66] enter:resource-destination[56,56] exit:resource-destination[56,56] enter:resource-title[59,64] exit:resource-title[59,64] exit:resource[54,66] exit:label-image[47,66] exit:chunk-text[47,66] exit:paragraph[47,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,80] enter:chunk-text[68,79] enter:label-image[68,79] enter:label-marker[68,69] exit:label-marker[68,69] enter:label-link[69,75] enter:label-marker[69,70] exit:label-marker[69,70] enter:label-text[70,74] enter:chunk-text[70,74] enter:data[70,74] exit:data[70,74] exit:chunk-text[70,74] exit:label-text[70,74] enter:label-marker[74,75] exit:label-marker[74,75] exit:label-link[69,75] enter:resource[75,79] enter:resource-destination[77,77] exit:resource-destination[77,77] exit:resource[75,79] exit:label-image[68,79] exit:chunk-text[68,79] exit:paragraph[68,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:paragraph[81,91] enter:chunk-text[81,90] enter:label-image[81,90] enter:label-marker[81,82] exit:label-marker[81,82] enter:label-link[82,88] enter:label-marker[82,83] exit:label-marker[82,83] enter:label-text[83,87] enter:chunk-text[83,87] enter:data[83,87] exit:data[83,87] exit:chunk-text[83,87] exit:label-text[83,87] enter:label-marker[87,88] exit:label-marker[87,88] exit:label-link[82,88] enter:resource[88,90] enter:resource-destination[89,89] exit:resource-destination[89,89] exit:resource[88,90] exit:label-image[81,90] exit:chunk-text[81,90] exit:paragraph[81,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:thematic-break[92,96] exit:thematic-break[92,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:paragraph[97,116] enter:chunk-text[97,115] enter:data[97,115] exit:data[97,115] exit:chunk-text[97,115] exit:paragraph[97,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,128] enter:chunk-text[117,127] enter:data[117,127] exit:data[117,127] exit:chunk-text[117,127] exit:paragraph[117,128] end=128
```

## parses: tree

```
Root[0,128]
  children[0]: Paragraph[0,19]
    children: Link[0,18] url[8,8] title[11,16]
      children: Text[1,5] value="link"
  children[1]: Paragraph[20,31]
    children: Link[20,30] url[28,28]
      children: Text[21,25] value="link"
  children[2]: Paragraph[32,41]
    children: Link[32,40] url[39,39]
      children: Text[33,37] value="link"
  children[3]: ThematicBreak[42,46]
  children[4]: Paragraph[47,67]
    children: Image[47,66] url[56,56] title[59,64]
      children: Text[49,53] value="link"
  children[5]: Paragraph[68,80]
    children: Image[68,79] url[77,77]
      children: Text[70,74] value="link"
  children[6]: Paragraph[81,91]
    children: Image[81,90] url[89,89]
      children: Text[83,87] value="link"
  children[7]: ThematicBreak[92,96]
  children[8]: Definition[97,116] name="link" value="link" url[106,106] title[109,114]
  children[9]: Definition[117,128] name="link" value="link" url[126,126]
```

## prints {"mode":"beautify"}: code

```
[link](<> "title")

[link](<>)

[link](<>)

***

![link](<> "title")

![link](<>)

![link](<>)

***

[link]: <> "title"

[link]: <>
```

## prints {"mode":"copy"}: code

```
[link](<> "title")

[link](<>)

[link]()

---

![link](<> "title")

![link](<>)

![link]()

---

[link]: <> "title"

[link]: <>

```
