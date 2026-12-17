## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,35] enter:chunk-text[27,34] enter:data[27,34] exit:data[27,34] exit:chunk-text[27,34] exit:paragraph[27,35] enter:list-ordered[35,49] enter:list-item[35,49] enter:list-item-prefix[35,37] enter:list-item-value[35,36] exit:list-item-value[35,36] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[35,37] enter:chunk-text[38,48] enter:data[38,48] exit:data[38,48] exit:chunk-text[38,48] exit:list-item[35,49] exit:list-ordered[35,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:setext-heading[50,60] enter:chunk-text[50,57] enter:data[50,57] exit:data[50,57] exit:chunk-text[50,57] enter:setext-heading-line[58,60] exit:setext-heading-line[58,60] exit:setext-heading[50,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,69] enter:chunk-text[61,68] enter:data[61,68] exit:data[61,68] exit:chunk-text[61,68] exit:paragraph[61,69] enter:list-unordered[69,71] enter:list-item[69,71] enter:list-item-prefix[69,70] enter:list-item-marker[69,70] exit:list-item-marker[69,70] exit:list-item-prefix[69,70] exit:list-item[69,71] exit:list-unordered[69,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,86] enter:chunk-text[72,85] enter:data[72,80] exit:data[72,80] enter:html-text[80,85] exit:html-text[80,85] exit:chunk-text[72,85] exit:paragraph[72,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:paragraph[87,107] enter:chunk-text[87,106] enter:data[87,99] exit:data[87,99] enter:data[99,106] exit:data[99,106] exit:chunk-text[87,106] exit:paragraph[87,107] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:setext-heading[108,127] enter:chunk-text[108,122] enter:data[108,122] exit:data[108,122] exit:chunk-text[108,122] enter:setext-heading-line[123,127] exit:setext-heading-line[123,127] exit:setext-heading[108,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,136] enter:chunk-text[128,135] enter:data[128,135] exit:data[128,135] exit:chunk-text[128,135] exit:paragraph[128,136] enter:list-ordered[136,146] enter:list-item[136,146] enter:list-item-prefix[136,138] enter:list-item-value[136,137] exit:list-item-value[136,137] enter:list-item-marker[137,138] exit:list-item-marker[137,138] exit:list-item-prefix[136,138] enter:chunk-text[139,145] enter:data[139,145] exit:data[139,145] exit:chunk-text[139,145] exit:list-item[136,146] exit:list-ordered[136,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:paragraph[147,155] enter:chunk-text[147,154] enter:data[147,154] exit:data[147,154] exit:chunk-text[147,154] exit:paragraph[147,155] enter:list-unordered[155,157] enter:list-item[155,157] enter:list-item-prefix[155,156] enter:list-item-marker[155,156] exit:list-item-marker[155,156] exit:list-item-prefix[155,156] exit:list-item[155,157] exit:list-unordered[155,157] enter:paragraph[157,168] enter:chunk-text[157,167] enter:data[157,167] exit:data[157,167] exit:chunk-text[157,167] exit:paragraph[157,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:paragraph[169,177] enter:chunk-text[169,176] enter:data[169,176] exit:data[169,176] exit:chunk-text[169,176] exit:paragraph[169,177] enter:list-unordered[177,181] enter:list-item[177,181] enter:list-item-prefix[177,178] enter:list-item-marker[177,178] exit:list-item-marker[177,178] exit:list-item-prefix[177,178] exit:list-item[177,181] exit:list-unordered[177,181] enter:paragraph[181,192] enter:chunk-text[181,191] enter:data[181,191] exit:data[181,191] exit:chunk-text[181,191] exit:paragraph[181,192] enter:line-ending-blank[192,193] exit:line-ending-blank[192,193] enter:paragraph[193,237] enter:chunk-text[193,236] enter:data[193,197] exit:data[193,197] enter:data[197,201] exit:data[197,201] enter:data[201,205] exit:data[201,205] enter:data[205,209] exit:data[205,209] enter:data[209,213] exit:data[209,213] enter:data[213,217] exit:data[213,217] enter:data[217,221] exit:data[217,221] enter:data[221,225] exit:data[221,225] enter:data[225,229] exit:data[225,229] enter:data[229,233] exit:data[229,233] enter:data[233,236] exit:data[233,236] exit:chunk-text[193,236] exit:paragraph[193,237] end=237
```

## parses: tree

```
Root[0,237]
  children[0]: Definition[0,8] name="a" value="a" url[5,7]
  children[1]: Paragraph[8,26]
    children: Text[12,25] value="indented text"
  children[2]: Definition[27,35] name="b" value="b" url[32,34]
  children[3]: Paragraph[35,49]
    children: Text[35,48] value="2. not a list"
  children[4]: Definition[50,58] name="c" value="c" url[55,57]
  children[5]: Paragraph[58,60]
    children: Text[58,59] value="-"
  children[6]: Definition[61,69] name="d" value="d" url[66,68]
  children[7]: Paragraph[69,71]
    children: Text[69,70] value="*"
  children[8]: Definition[72,80] name="e" value="e" url[77,79]
  children[9]: Paragraph[80,86]
    children: Html[80,85] value="<x-y>"
  children[10]: Definition[87,95] name="f" value="f" url[92,94]
  children[11]: Definition[99,107] name="g" value="g" url[104,106]
  children[12]: Definition[108,116] name="h" value="h" url[113,115]
  children[13]: Heading[116,127] value=1 setext
    children: Text[116,122] value="setext"
  children[14]: Definition[128,136] name="i" value="i" url[133,135]
  children[15]: List[136,146] value=1 ordered
    children: ListItem[136,146]
      children: Paragraph[139,146]
        children: Text[139,145] value="a list"
  children[16]: Definition[147,155] name="j" value="j" url[152,154]
  children[17]: Paragraph[155,168]
    children[0]: Text[155,156] value="*"
    children[1]: Text[156,157] value="\n"
    children[2]: Text[157,167] value="soft break"
  children[18]: Definition[169,177] name="k" value="k" url[174,176]
  children[19]: Paragraph[177,192]
    children[0]: Text[177,178] value="*"
    children[1]: Break[178,181]
    children[2]: Text[181,191] value="hard break"
  children[20]: Paragraph[193,237]
    children[0]: LinkReference[193,196] name="a" value="a"
      children: Text[194,195] value="a"
    children[1]: Text[196,197] value=" "
    children[2]: LinkReference[197,200] name="b" value="b"
      children: Text[198,199] value="b"
    children[3]: Text[200,201] value=" "
    children[4]: LinkReference[201,204] name="c" value="c"
      children: Text[202,203] value="c"
    children[5]: Text[204,205] value=" "
    children[6]: LinkReference[205,208] name="d" value="d"
      children: Text[206,207] value="d"
    children[7]: Text[208,209] value=" "
    children[8]: LinkReference[209,212] name="e" value="e"
      children: Text[210,211] value="e"
    children[9]: Text[212,213] value=" "
    children[10]: LinkReference[213,216] name="f" value="f"
      children: Text[214,215] value="f"
    children[11]: Text[216,217] value=" "
    children[12]: LinkReference[217,220] name="g" value="g"
      children: Text[218,219] value="g"
    children[13]: Text[220,221] value=" "
    children[14]: LinkReference[221,224] name="h" value="h"
      children: Text[222,223] value="h"
    children[15]: Text[224,225] value=" "
    children[16]: LinkReference[225,228] name="i" value="i"
      children: Text[226,227] value="i"
    children[17]: Text[228,229] value=" "
    children[18]: LinkReference[229,232] name="j" value="j"
      children: Text[230,231] value="j"
    children[19]: Text[232,233] value=" "
    children[20]: LinkReference[233,236] name="k" value="k"
      children: Text[234,235] value="k"
```

## prints {"mode":"beautify"}: code

```
[a]: /a

indented text

[b]: /b

2\. not a list

[c]: /c

\-

[d]: /d

\*

[e]: /e
<x-y>

[f]: /f

[g]: /g

[h]: /h

setext
===

[i]: /i

1. a list

[j]: /j

\*
soft break

[k]: /k

\*\
hard break

[a] [b] [c] [d] [e] [f] [g] [h] [i] [j] [k]

```

## prints {"mode":"copy"}: code

```
[a]: /a
    indented text

[b]: /b
2. not a list

[c]: /c
-

[d]: /d
*

[e]: /e
<x-y>

[f]: /f
    [g]: /g

[h]: /h
setext
===

[i]: /i
1. a list

[j]: /j
*
soft break

[k]: /k
*  
hard break

[a] [b] [c] [d] [e] [f] [g] [h] [i] [j] [k]

```
