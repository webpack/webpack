## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,24] whitespace[24,25] ident[25,35] whitespace[35,36] ident[36,37] comma[37,38] whitespace[38,39] ident[39,50] right-curly-bracket[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,63] colon[63,64] ident[64,75] whitespace[75,76] ident[76,86] comma[86,87] ident[87,98] right-curly-bracket[98,99] ident[99,100] left-curly-bracket[100,101] ident[101,111] colon[111,112] url[112,118|116,117] whitespace[118,119] number[119,120]integer whitespace[120,121] number[121,122]integer whitespace[122,123] ident[123,134] whitespace[134,135] ident[135,145] comma[145,146] whitespace[146,147] url[147,153|151,152] whitespace[153,154] ident[154,158] whitespace[158,159] ident[159,162] right-curly-bracket[162,163] end=163
```

## parses: tree

```
Stylesheet[0,163]
  rules[0]: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="background" name[2,12] value[13,50]
      value[0]: Ident[13,24] value="PaDDING-BOX"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,35] value="border-box"
      value[3]: Whitespace[35,36] value=" "
      value[4]: Ident[36,37] value="a"
      value[5]: Comma[37,38] value=","
      value[6]: Whitespace[38,39] value=" "
      value[7]: Ident[39,50] value="padding-box"
  rules[1]: QualifiedRule[51,99] block[52,99]
    prelude: Ident[51,52] value="b"
    declarations: Declaration[53,98] name="background" name[53,63] value[64,98]
      value[0]: Ident[64,75] value="padding-box"
      value[1]: Whitespace[75,76] value=" "
      value[2]: Ident[76,86] value="border-box"
      value[3]: Comma[86,87] value=","
      value[4]: Ident[87,98] value="padding-box"
  rules[2]: QualifiedRule[99,163] block[100,163]
    prelude: Ident[99,100] value="c"
    declarations: Declaration[101,162] name="background" name[101,111] value[112,162]
      value[0]: Url[112,118] value="a" value[116,117]
      value[1]: Whitespace[118,119] value=" "
      value[2]: Number[119,120] value=0 integer value[119,120]
      value[3]: Whitespace[120,121] value=" "
      value[4]: Number[121,122] value=0 integer value[121,122]
      value[5]: Whitespace[122,123] value=" "
      value[6]: Ident[123,134] value="padding-box"
      value[7]: Whitespace[134,135] value=" "
      value[8]: Ident[135,145] value="border-box"
      value[9]: Comma[145,146] value=","
      value[10]: Whitespace[146,147] value=" "
      value[11]: Url[147,153] value="b" value[151,152]
      value[12]: Whitespace[153,154] value=" "
      value[13]: Ident[154,158] value="left"
      value[14]: Whitespace[158,159] value=" "
      value[15]: Ident[159,162] value="top"
```

## prints {"mode":"beautify"}: code

```
a {
  background:
    padding-box border-box a,
    padding-box;
}
b {
  background:
    padding-box border-box,
    padding-box;
}
c {
  background:
    url(a) 0 0 padding-box border-box,
    url(b) left top;
}

```

## prints {"mode":"minify"}: code

```
a{background:a,padding-box}b{background:none,padding-box}c{background:url(a)0 0,url(b)}
```

## prints {"mode":"copy"}: code

```
a{background:PaDDING-BOX border-box a, padding-box}b{background:padding-box border-box,padding-box}c{background:url(a) 0 0 padding-box border-box, url(b) left top}
```
