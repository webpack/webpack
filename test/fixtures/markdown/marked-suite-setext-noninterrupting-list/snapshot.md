## tokenizes: tokens

```
enter:setext-heading[0,11] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] enter:setext-heading-line[7,11] exit:setext-heading-line[7,11] exit:setext-heading[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:setext-heading[12,23] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] enter:setext-heading-line[19,23] exit:setext-heading-line[19,23] exit:setext-heading[12,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:setext-heading[24,43] enter:chunk-text[24,38] enter:data[24,38] exit:data[24,38] exit:chunk-text[24,38] enter:setext-heading-line[39,43] exit:setext-heading-line[39,43] exit:setext-heading[24,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:setext-heading[44,55] enter:chunk-text[44,50] enter:data[44,50] exit:data[44,50] exit:chunk-text[44,50] enter:setext-heading-line[51,55] exit:setext-heading-line[51,55] exit:setext-heading[44,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:setext-heading[56,64] enter:chunk-text[56,59] enter:data[56,59] exit:data[56,59] exit:chunk-text[56,59] enter:setext-heading-line[60,64] exit:setext-heading-line[60,64] exit:setext-heading[56,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:setext-heading[65,74] enter:chunk-text[65,69] enter:data[65,69] exit:data[65,69] exit:chunk-text[65,69] enter:setext-heading-line[70,74] exit:setext-heading-line[70,74] exit:setext-heading[65,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:paragraph[75,77] enter:chunk-text[75,76] enter:data[75,76] exit:data[75,76] exit:chunk-text[75,76] exit:paragraph[75,77] enter:list-ordered[77,96] enter:list-item[77,86] enter:list-item-prefix[77,79] enter:list-item-value[77,78] exit:list-item-value[77,78] enter:list-item-marker[78,79] exit:list-item-marker[78,79] exit:list-item-prefix[77,79] enter:chunk-text[80,81] enter:data[80,81] exit:data[80,81] exit:chunk-text[80,81] enter:chunk-text[82,85] enter:data[82,85] exit:data[82,85] exit:chunk-text[82,85] exit:list-item[77,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:list-item[87,96] enter:list-item-prefix[87,89] enter:list-item-value[87,88] exit:list-item-value[87,88] enter:list-item-marker[88,89] exit:list-item-marker[88,89] exit:list-item-prefix[87,89] enter:chunk-text[90,91] enter:data[90,91] exit:data[90,91] exit:chunk-text[90,91] enter:chunk-text[92,95] enter:data[92,95] exit:data[92,95] exit:chunk-text[92,95] exit:list-item[87,96] exit:list-ordered[77,96] enter:line-ending-blank[96,97] exit:line-ending-blank[96,97] enter:paragraph[97,99] enter:chunk-text[97,98] enter:data[97,98] exit:data[97,98] exit:chunk-text[97,98] exit:paragraph[97,99] enter:list-unordered[99,107] enter:list-item[99,107] enter:list-item-prefix[99,100] enter:list-item-marker[99,100] exit:list-item-marker[99,100] exit:list-item-prefix[99,100] enter:chunk-text[101,102] enter:data[101,102] exit:data[101,102] exit:chunk-text[101,102] enter:chunk-text[103,106] enter:data[103,106] exit:data[103,106] exit:chunk-text[103,106] exit:list-item[99,107] exit:list-unordered[99,107] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:paragraph[108,115] enter:chunk-text[108,114] enter:data[108,114] exit:data[108,114] exit:chunk-text[108,114] exit:paragraph[108,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,120] enter:chunk-text[116,119] enter:data[116,119] exit:data[116,119] exit:chunk-text[116,119] exit:paragraph[116,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:paragraph[121,123] enter:chunk-text[121,122] enter:data[121,122] exit:data[121,122] exit:chunk-text[121,122] exit:paragraph[121,123] enter:html-flow[123,135] exit:html-flow[123,135] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:setext-heading[136,147] enter:chunk-text[136,142] enter:data[136,142] exit:data[136,142] exit:chunk-text[136,142] enter:setext-heading-line[143,147] exit:setext-heading-line[143,147] exit:setext-heading[136,147] enter:line-ending-blank[147,148] exit:line-ending-blank[147,148] enter:setext-heading[148,161] enter:chunk-text[148,156] enter:data[148,156] exit:data[148,156] exit:chunk-text[148,156] enter:setext-heading-line[157,161] exit:setext-heading-line[157,161] exit:setext-heading[148,161] end=161
```

## parses: tree

```
Root[0,161]
  children[0]: Heading[0,11] value=1 setext
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,6] value="2. b"
  children[1]: Heading[12,23] value=2 setext
    children[0]: Text[12,13] value="a"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,18] value="0) b"
  children[2]: Heading[24,43] value=1 setext
    children[0]: Text[24,25] value="a"
    children[1]: Text[25,26] value="\n"
    children[2]: Text[26,38] value="123456789. b"
  children[3]: Heading[44,55] value=1 setext
    children[0]: Text[44,45] value="a"
    children[1]: Text[45,46] value="\n"
    children[2]: Text[46,50] value="2.\tb"
  children[4]: Heading[56,64] value=1 setext
    children[0]: Text[56,57] value="a"
    children[1]: Text[57,58] value="\n"
    children[2]: Text[58,59] value="+"
  children[5]: Heading[65,74] value=1 setext
    children[0]: Text[65,66] value="a"
    children[1]: Text[66,67] value="\n"
    children[2]: Text[67,69] value="1."
  children[6]: Paragraph[75,77]
    children: Text[75,76] value="a"
  children[7]: List[77,96] value=1 ordered spread
    children[0]: ListItem[77,86]
      children: Paragraph[80,86]
        children[0]: Text[80,81] value="b"
        children[1]: Text[81,82] value="\n"
        children[2]: Text[82,85] value="==="
    children[1]: ListItem[87,96]
      children: Paragraph[90,96]
        children[0]: Text[90,91] value="b"
        children[1]: Text[91,92] value="\n"
        children[2]: Text[92,95] value="==="
  children[8]: Paragraph[97,99]
    children: Text[97,98] value="a"
  children[9]: List[99,107]
    children: ListItem[99,107]
      children: Paragraph[101,107]
        children[0]: Text[101,102] value="b"
        children[1]: Text[102,103] value="\n"
        children[2]: Text[103,106] value="==="
  children[10]: Paragraph[108,115]
    children[0]: Text[108,109] value="a"
    children[1]: Text[109,110] value="\n"
    children[2]: Text[110,114] value="2. b"
  children[11]: Paragraph[116,120]
    children: Text[116,119] value="==="
  children[12]: Paragraph[121,123]
    children: Text[121,122] value="a"
  children[13]: Html[123,135] value="<table>\n===\n"
  children[14]: Heading[136,147] value=2 setext
    children[0]: Text[136,137] value="a"
    children[1]: Text[137,138] value="\n"
    children[2]: Text[138,142] value="2. b"
  children[15]: Heading[148,161] value=1 setext
    children[0]: Text[148,149] value="a"
    children[1]: Text[149,150] value="\n"
    children[2]: Text[150,154] value="2. b"
    children[3]: Text[154,155] value="\n"
    children[4]: Text[155,156] value="c"
```

## prints {"mode":"beautify"}: code

```
a
2. b
===

a
0) b
---

a
123456789. b
===

a
2.	b
===

a
+
===

a
1.
===

a

1. b
   \=\=\=

2. b
   \=\=\=

a

- b
  \=\=\=

a
2. b

\=\=\=

a

<table>
===

a
2. b
---

a
2. b
c
===

```

## prints {"mode":"copy"}: code

```
a
2. b
===

a
0) b
---

a
123456789. b
===

a
2.	b
===

a
+
===

a
1.
===

a
1. b
===

2. b
===

a
- b
===

a
2. b

===

a
<table>
===

a
2. b
---

a
2. b
c
===

```
