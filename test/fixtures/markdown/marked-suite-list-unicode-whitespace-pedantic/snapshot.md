## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-unordered[1,6] enter:list-item[1,6] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,5] enter:data[3,5] exit:data[3,5] exit:chunk-text[3,5] exit:list-item[1,6] exit:list-unordered[1,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:thematic-break[7,11] exit:thematic-break[7,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-unordered[12,16] enter:list-item[12,16] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:list-item[12,16] exit:list-unordered[12,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,19] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:paragraph[17,19] enter:list-unordered[19,23] enter:list-item[19,23] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:list-item[19,23] exit:list-unordered[19,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:thematic-break[24,28] exit:thematic-break[24,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-unordered[29,39] enter:list-item[29,39] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:list-item[29,39] exit:list-unordered[29,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:thematic-break[40,44] exit:thematic-break[40,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:list-unordered[45,49] enter:list-item[45,49] enter:list-item-prefix[45,46] enter:list-item-marker[45,46] exit:list-item-marker[45,46] exit:list-item-prefix[45,46] enter:chunk-text[47,48] enter:data[47,48] exit:data[47,48] exit:chunk-text[47,48] exit:list-item[45,49] exit:list-unordered[45,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:thematic-break[50,54] exit:thematic-break[50,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:list-unordered[55,60] enter:list-item[55,60] enter:list-item-prefix[55,56] enter:list-item-marker[55,56] exit:list-item-marker[55,56] exit:list-item-prefix[55,56] enter:chunk-text[57,59] enter:data[57,59] exit:data[57,59] exit:chunk-text[57,59] exit:list-item[55,60] exit:list-unordered[55,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:thematic-break[61,65] exit:thematic-break[61,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:list-unordered[66,75] enter:list-item[66,75] enter:list-item-prefix[66,67] enter:list-item-marker[66,67] exit:list-item-marker[66,67] exit:list-item-prefix[66,67] enter:chunk-text[68,69] enter:data[68,69] exit:data[68,69] exit:chunk-text[68,69] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:chunk-text[73,74] enter:data[73,74] exit:data[73,74] exit:chunk-text[73,74] exit:list-item[66,75] exit:list-unordered[66,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: List[1,6]
    children: ListItem[1,6]
      children: Paragraph[3,6]
        children: Text[3,5] value="a "
  children[1]: ThematicBreak[7,11]
  children[2]: List[12,16]
    children: ListItem[12,16]
      children: Paragraph[14,16]
        children: Text[14,15] value="a"
  children[3]: Paragraph[17,19]
    children: Text[17,18] value=" "
  children[4]: List[19,23]
    children: ListItem[19,23]
      children: Paragraph[21,23]
        children: Text[21,22] value="b"
  children[5]: ThematicBreak[24,28]
  children[6]: List[29,39]
    children: ListItem[29,39]
      children: Paragraph[31,39]
        children[0]: Text[31,32] value="a"
        children[1]: Text[32,33] value="\n"
        children[2]: Text[35,36] value=" "
        children[3]: Text[36,37] value="\n"
        children[4]: Text[37,38] value="b"
  children[7]: ThematicBreak[40,44]
  children[8]: List[45,49]
    children: ListItem[45,49]
      children: Paragraph[47,49]
        children: Text[47,48] value=" "
  children[9]: ThematicBreak[50,54]
  children[10]: List[55,60]
    children: ListItem[55,60]
      children: Paragraph[57,60]
        children: Text[57,59] value=" a"
  children[11]: ThematicBreak[61,65]
  children[12]: List[66,75]
    children: ListItem[66,75] spread
      children[0]: Paragraph[68,70]
        children: Text[68,69] value=" "
      children[1]: Paragraph[73,75]
        children: Text[73,74] value="b"
```

## prints {"mode":"beautify"}: code

```
- a 

***

- a

 

- b

***

- a
   
  b

***

-  

***

-  a

***

-  
  
  b
```

## prints {"mode":"copy"}: code

```

- a 

---

- a

 
- b

---

- a
   
b

---

-  

---

-  a

---

-  

  b

```
