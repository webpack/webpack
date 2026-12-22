## tokenizes: tokens

```
enter:list-unordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,12] enter:data[6,12] exit:data[6,12] exit:chunk-text[6,12] exit:list-item[0,13] exit:list-unordered[0,13] enter:paragraph[13,15] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:paragraph[13,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:thematic-break[16,20] exit:thematic-break[16,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-unordered[21,34] enter:list-item[21,34] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,24] enter:data[23,24] exit:data[23,24] exit:chunk-text[23,24] enter:chunk-text[27,33] enter:data[27,33] exit:data[27,33] exit:chunk-text[27,33] exit:list-item[21,34] exit:list-unordered[21,34] enter:paragraph[34,36] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] exit:paragraph[34,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:thematic-break[37,41] exit:thematic-break[37,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:list-unordered[42,57] enter:list-item[42,57] enter:list-item-prefix[42,43] enter:list-item-marker[42,43] exit:list-item-marker[42,43] exit:list-item-prefix[42,43] enter:chunk-text[44,45] enter:data[44,45] exit:data[44,45] exit:chunk-text[44,45] enter:chunk-text[48,56] enter:data[48,56] exit:data[48,56] exit:chunk-text[48,56] exit:list-item[42,57] exit:list-unordered[42,57] enter:paragraph[57,59] enter:chunk-text[57,58] enter:data[57,58] exit:data[57,58] exit:chunk-text[57,58] exit:paragraph[57,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:thematic-break[60,64] exit:thematic-break[60,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:list-unordered[65,79] enter:list-item[65,79] enter:list-item-prefix[65,66] enter:list-item-marker[65,66] exit:list-item-marker[65,66] exit:list-item-prefix[65,66] enter:chunk-text[67,68] enter:data[67,68] exit:data[67,68] exit:chunk-text[67,68] enter:chunk-text[71,74] enter:data[71,74] exit:data[71,74] exit:chunk-text[71,74] enter:chunk-text[77,78] enter:data[77,78] exit:data[77,78] exit:chunk-text[77,78] exit:list-item[65,79] exit:list-unordered[65,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:thematic-break[80,84] exit:thematic-break[80,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:list-unordered[85,100] enter:list-item[85,100] enter:list-item-prefix[85,86] enter:list-item-marker[85,86] exit:list-item-marker[85,86] exit:list-item-prefix[85,86] enter:chunk-text[87,88] enter:data[87,88] exit:data[87,88] exit:chunk-text[87,88] enter:chunk-text[91,95] enter:data[91,95] exit:data[91,95] exit:chunk-text[91,95] enter:chunk-text[98,99] enter:data[98,99] exit:data[98,99] exit:chunk-text[98,99] exit:list-item[85,100] exit:list-unordered[85,100] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:thematic-break[101,105] exit:thematic-break[101,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:list-unordered[106,125] enter:list-item[106,125] enter:list-item-prefix[106,107] enter:list-item-marker[106,107] exit:list-item-marker[106,107] exit:list-item-prefix[106,107] enter:chunk-text[108,109] enter:data[108,109] exit:data[108,109] exit:chunk-text[108,109] enter:chunk-text[112,118] enter:data[112,118] exit:data[112,118] exit:chunk-text[112,118] enter:chunk-text[121,124] enter:data[121,124] exit:data[121,124] exit:chunk-text[121,124] exit:list-item[106,125] exit:list-unordered[106,125] enter:paragraph[125,127] enter:chunk-text[125,126] enter:data[125,126] exit:data[125,126] exit:chunk-text[125,126] exit:paragraph[125,127] end=127
```

## parses: tree

```
Root[0,127]
  children[0]: List[0,15]
    children: ListItem[0,15]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Blockquote[6,15]
        children: List[8,15] value=2 ordered
          children: ListItem[8,15]
            children: Paragraph[11,15]
              children[0]: Text[11,12] value="b"
              children[1]: Text[12,13] value="\n"
              children[2]: Text[13,14] value="c"
  children[1]: ThematicBreak[16,20]
  children[2]: List[21,36]
    children: ListItem[21,36]
      children[0]: Paragraph[23,25]
        children: Text[23,24] value="a"
      children[1]: Blockquote[27,36]
        children: List[29,36] value=0 ordered
          children: ListItem[29,36]
            children: Paragraph[32,36]
              children[0]: Text[32,33] value="b"
              children[1]: Text[33,34] value="\n"
              children[2]: Text[34,35] value="c"
  children[3]: ThematicBreak[37,41]
  children[4]: List[42,59]
    children: ListItem[42,59]
      children[0]: Paragraph[44,46]
        children: Text[44,45] value="a"
      children[1]: Blockquote[48,59]
        children: Blockquote[50,59]
          children: List[52,59] value=2 ordered
            children: ListItem[52,59]
              children: Paragraph[55,59]
                children[0]: Text[55,56] value="b"
                children[1]: Text[56,57] value="\n"
                children[2]: Text[57,58] value="c"
  children[5]: ThematicBreak[60,64]
  children[6]: List[65,79]
    children: ListItem[65,79]
      children[0]: Paragraph[67,69]
        children: Text[67,68] value="a"
      children[1]: Blockquote[71,75]
        children: List[73,75]
          children: ListItem[73,75]
      children[2]: Paragraph[77,79]
        children: Text[77,78] value="c"
  children[7]: ThematicBreak[80,84]
  children[8]: List[85,100]
    children: ListItem[85,100]
      children[0]: Paragraph[87,89]
        children: Text[87,88] value="a"
      children[1]: Blockquote[91,96]
        children: List[93,96] value=2 ordered
          children: ListItem[93,96]
      children[2]: Paragraph[98,100]
        children: Text[98,99] value="c"
  children[9]: ThematicBreak[101,105]
  children[10]: List[106,127]
    children: ListItem[106,127]
      children[0]: Paragraph[108,110]
        children: Text[108,109] value="a"
      children[1]: Blockquote[112,127]
        children: List[114,127] value=2 ordered
          children: ListItem[114,127]
            children: Paragraph[117,127]
              children[0]: Text[117,118] value="b"
              children[1]: Text[118,119] value="\n"
              children[2]: Text[123,124] value="c"
              children[3]: Text[124,125] value="\n"
              children[4]: Text[125,126] value="d"
```

## prints {"mode":"beautify"}: code

```
- a
  > 2. b
  >    c

***

- a
  > 0. b
  >    c

***

- a
  > > 2. b
  > >    c

***

- a
  > - 
  c

***

- a
  > 2. 
  c

***

- a
  > 2. b
  >    c
  >    d
```

## prints {"mode":"copy"}: code

```
- a
  > 2. b
c

---

- a
  > 0. b
c

---

- a
  > > 2. b
c

---

- a
  > -
  c

---

- a
  > 2.
  c

---

- a
  > 2. b
  > c
d

```
