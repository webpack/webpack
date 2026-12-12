## tokenizes: tokens

```
enter:paragraph[0,80] enter:chunk-text[0,79] enter:data[0,8] exit:data[0,8] enter:data[8,16] exit:data[8,16] enter:data[16,24] exit:data[16,24] enter:data[24,36] exit:data[24,36] enter:data[36,44] exit:data[36,44] enter:data[44,56] exit:data[44,56] enter:data[56,64] exit:data[56,64] enter:data[64,72] exit:data[64,72] enter:data[72,79] exit:data[72,79] exit:chunk-text[0,79] exit:paragraph[0,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:thematic-break[81,85] exit:thematic-break[81,85] enter:line-ending-blank[85,86] exit:line-ending-blank[85,86] enter:paragraph[86,192] enter:chunk-text[86,191] enter:data[86,94] exit:data[86,94] enter:data[94,102] exit:data[94,102] enter:data[102,110] exit:data[102,110] enter:data[110,121] exit:data[110,121] enter:hard-break-escape[121,123] exit:hard-break-escape[121,123] enter:data[123,135] exit:data[123,135] enter:data[135,143] exit:data[135,143] enter:data[143,154] exit:data[143,154] enter:hard-break-escape[154,156] exit:hard-break-escape[154,156] enter:data[156,168] exit:data[156,168] enter:data[168,176] exit:data[168,176] enter:data[176,184] exit:data[176,184] enter:data[184,191] exit:data[184,191] exit:chunk-text[86,191] exit:paragraph[86,192] end=192
```

## parses: tree

```
Root[0,192]
  children[0]: Definition[0,8] name="^a" value="^a" url[6,7]
  children[1]: Definition[8,16] name="^a" value="^a" url[14,15]
  children[2]: Definition[16,24] name="^a" value="^a" url[22,23]
  children[3]: Paragraph[24,80]
    children[0]: LinkReference[24,28] name="^a" value="^a"
      children: Text[25,27] value="^a"
    children[1]: Text[28,35] value=": > 123"
    children[2]: Text[35,36] value="\n"
    children[3]: LinkReference[36,40] name="^a" value="^a"
      children: Text[37,39] value="^a"
    children[4]: Text[40,43] value=": a"
    children[5]: Text[43,44] value="\n"
    children[6]: LinkReference[44,48] name="^a" value="^a"
      children: Text[45,47] value="^a"
    children[7]: Text[48,55] value=": > 123"
    children[8]: Text[55,56] value="\n"
    children[9]: LinkReference[56,60] name="^a" value="^a"
      children: Text[57,59] value="^a"
    children[10]: Text[60,63] value=": a"
    children[11]: Text[63,64] value="\n"
    children[12]: LinkReference[64,68] name="^a" value="^a"
      children: Text[65,67] value="^a"
    children[13]: Text[68,71] value=": a"
    children[14]: Text[71,72] value="\n"
    children[15]: LinkReference[72,76] name="^a" value="^a"
      children: Text[73,75] value="^a"
    children[16]: Text[76,79] value=": a"
  children[4]: ThematicBreak[81,85]
  children[5]: Definition[86,94] name="^a" value="^a" url[92,93]
  children[6]: Definition[94,102] name="^a" value="^a" url[100,101]
  children[7]: Definition[102,110] name="^a" value="^a" url[108,109]
  children[8]: Paragraph[110,192]
    children[0]: LinkReference[110,114] name="^a" value="^a"
      children: Text[111,113] value="^a"
    children[1]: Text[114,121] value=": > 123"
    children[2]: Break[121,123]
    children[3]: Text[129,134] value="> 456"
    children[4]: Text[134,135] value="\n"
    children[5]: LinkReference[135,139] name="^a" value="^a"
      children: Text[136,138] value="^a"
    children[6]: Text[139,142] value=": a"
    children[7]: Text[142,143] value="\n"
    children[8]: LinkReference[143,147] name="^a" value="^a"
      children: Text[144,146] value="^a"
    children[9]: Text[147,154] value=": > 123"
    children[10]: Break[154,156]
    children[11]: Text[162,167] value="> 456"
    children[12]: Text[167,168] value="\n"
    children[13]: LinkReference[168,172] name="^a" value="^a"
      children: Text[169,171] value="^a"
    children[14]: Text[172,175] value=": a"
    children[15]: Text[175,176] value="\n"
    children[16]: LinkReference[176,180] name="^a" value="^a"
      children: Text[177,179] value="^a"
    children[17]: Text[180,183] value=": a"
    children[18]: Text[183,184] value="\n"
    children[19]: LinkReference[184,188] name="^a" value="^a"
      children: Text[185,187] value="^a"
    children[20]: Text[188,191] value=": a"
```

## prints {"mode":"beautify"}: code

```
[^a]: a

[^a]: a

[^a]: a

[^a]: > 123
[^a]: a
[^a]: > 123
[^a]: a
[^a]: a
[^a]: a

***

[^a]: a

[^a]: a

[^a]: a

[^a]: > 123\
\> 456
[^a]: a
[^a]: > 123\
\> 456
[^a]: a
[^a]: a
[^a]: a
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
[^a]: a

[^a]: a

[^a]: a

[^a]: > 123

[^a]: a

[^a]: > 123

[^a]: a

[^a]: a

[^a]: a

***

[^a]: a

[^a]: a

[^a]: a

[^a]: > 123\
    > 456

[^a]: a

[^a]: > 123\
    > 456

[^a]: a

[^a]: a

[^a]: a
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
[^a]: a

[^a]: a

[^a]: a

[^a]: > 123

[^a]: a

[^a]: > 123

[^a]: a

[^a]: a

[^a]: a

***

[^a]: a

[^a]: a

[^a]: a

[^a]: > 123\
    > 456

[^a]: a

[^a]: > 123\
    > 456

[^a]: a

[^a]: a

[^a]: a
```

## prints {"mode":"copy"}: code

```
[^a]: a
[^a]: a
[^a]: a
[^a]: > 123
[^a]: a
[^a]: > 123
[^a]: a
[^a]: a
[^a]: a

---

[^a]: a
[^a]: a
[^a]: a
[^a]: > 123\
      > 456
[^a]: a
[^a]: > 123\
      > 456
[^a]: a
[^a]: a
[^a]: a

```
