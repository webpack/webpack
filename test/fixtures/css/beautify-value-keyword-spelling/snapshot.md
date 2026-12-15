## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,12] colon[12,13] whitespace[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] ident[18,24] whitespace[24,25] ident[25,37] semicolon[37,38] whitespace[38,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,60] semicolon[60,61] whitespace[61,64] ident[64,74] colon[74,75] whitespace[75,76] function[76,92|76,91] ident[92,104] comma[104,105] whitespace[105,106] ident[106,118] right-parenthesis[118,119] semicolon[119,120] whitespace[120,123] ident[123,128] colon[128,129] whitespace[129,130] function[130,134|130,133] ident[134,138] whitespace[138,139] ident[139,151] whitespace[151,152] ident[152,153] whitespace[153,154] ident[154,155] whitespace[155,156] ident[156,157] right-parenthesis[157,158] semicolon[158,159] whitespace[159,162] ident[162,168] colon[168,169] whitespace[169,170] function[170,175|170,174] ident[175,187] comma[187,188] whitespace[188,189] ident[189,201] right-parenthesis[201,202] semicolon[202,203] whitespace[203,206] ident[206,213] colon[213,214] whitespace[214,215] string[215,229|216,228] whitespace[229,230] string[230,244|231,243] semicolon[244,245] whitespace[245,248] ident[248,257] colon[257,258] whitespace[258,259] ident[259,271] semicolon[271,272] whitespace[272,273] right-curly-bracket[273,274] whitespace[274,275] at-keyword[275,284|276,284] whitespace[284,285] left-parenthesis[285,286] ident[286,291] colon[291,292] whitespace[292,293] ident[293,305] right-parenthesis[305,306] whitespace[306,307] left-curly-bracket[307,308] whitespace[308,309] ident[309,310] whitespace[310,311] left-curly-bracket[311,312] whitespace[312,313] ident[313,318] colon[318,319] whitespace[319,320] ident[320,332] semicolon[332,333] whitespace[333,334] right-curly-bracket[334,335] whitespace[335,336] right-curly-bracket[336,337] whitespace[337,338] end=338
```

## parses: tree

```
Stylesheet[0,338]
  rules[0]: QualifiedRule[0,274] block[2,274]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,37] name="border" name[6,12] value[14,37]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,24] value="dashed"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,37] value="currentColor"
    declarations[1]: Declaration[41,60] name="color" name[41,46] value[48,60]
      value: Ident[48,60] value="currentcolor"
    declarations[2]: Declaration[64,119] name="background" name[64,74] value[76,119]
      value: Function[76,119] name="linear-gradient" name[76,91]
        value[0]: Ident[92,104] value="currentColor"
        value[1]: Comma[104,105] value=","
        value[2]: Whitespace[105,106] value=" "
        value[3]: Ident[106,118] value="CURRENTCOLOR"
    declarations[3]: Declaration[123,158] name="color" name[123,128] value[130,158]
      value: Function[130,158] name="rgb" name[130,133]
        value[0]: Ident[134,138] value="from"
        value[1]: Whitespace[138,139] value=" "
        value[2]: Ident[139,151] value="currentColor"
        value[3]: Whitespace[151,152] value=" "
        value[4]: Ident[152,153] value="r"
        value[5]: Whitespace[153,154] value=" "
        value[6]: Ident[154,155] value="g"
        value[7]: Whitespace[155,156] value=" "
        value[8]: Ident[156,157] value="b"
    declarations[4]: Declaration[162,202] name="custom" name[162,168] value[170,202]
      value: Function[170,202] name="func" name[170,174]
        value[0]: Ident[175,187] value="currentColor"
        value[1]: Comma[187,188] value=","
        value[2]: Whitespace[188,189] value=" "
        value[3]: Ident[189,201] value="CURRENTCOLOR"
    declarations[5]: Declaration[206,244] name="content" name[206,213] value[215,244]
      value[0]: String[215,229] value="currentColor" value[216,228]
      value[1]: Whitespace[229,230] value=" "
      value[2]: String[230,244] value="CURRENTCOLOR" value[231,243]
    declarations[6]: Declaration[248,271] name="--keyword" name[248,257] value[259,271]
      value: Ident[259,271] value="CURRENTCOLOR"
  rules[1]: AtRule[275,337] name="supports" name[276,284] block[307,337]
    prelude[0]: Whitespace[284,285] value=" "
    prelude[1]: SimpleBlock[285,306] value="("
      value[0]: Ident[286,291] value="color"
      value[1]: Colon[291,292] value=":"
      value[2]: Whitespace[292,293] value=" "
      value[3]: Ident[293,305] value="currentColor"
    prelude[2]: Whitespace[306,307] value=" "
    rules: QualifiedRule[309,335] block[311,335]
      prelude[0]: Ident[309,310] value="a"
      prelude[1]: Whitespace[310,311] value=" "
      declarations: Declaration[313,332] name="color" name[313,318] value[320,332]
        value: Ident[320,332] value="CURRENTCOLOR"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px dashed currentColor;
  color: currentcolor;
  background: linear-gradient(currentColor, CURRENTCOLOR);
  color: rgb(from currentColor r g b);
  custom: func(currentColor, CURRENTCOLOR);
  content: "currentColor" "CURRENTCOLOR";
  --keyword: CURRENTCOLOR;
}
@supports (color: currentColor) {
  a {
    color: CURRENTCOLOR;
  }
}

```

## prints {"mode":"minify"}: code

```
a{border:1px dashed;color:currentcolor;background:linear-gradient(currentColor,CURRENTCOLOR);color:rgb(from currentColor r g b);custom:func(currentColor,CURRENTCOLOR);content:"currentColor""CURRENTCOLOR";--keyword:CURRENTCOLOR}@supports(color:currentColor){a{color:currentcolor}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
a {
  border: 1px dashed currentColor;
  color: currentcolor;
  background: linear-gradient(
    currentColor,
    CURRENTCOLOR
  );
  color: rgb(from currentColor r g b);
  custom: func(
    currentColor,
    CURRENTCOLOR
  );
  content: "currentColor" "CURRENTCOLOR";
  --keyword: CURRENTCOLOR;
}
@supports (color: currentColor) {
  a {
    color: CURRENTCOLOR;
  }
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    border: 1px dashed currentColor;
    color: currentcolor;
    background: linear-gradient(
        currentColor,
        CURRENTCOLOR
    );
    color: rgb(from currentColor r g b);
    custom: func(
        currentColor,
        CURRENTCOLOR
    );
    content: "currentColor"
        "CURRENTCOLOR";
    --keyword: CURRENTCOLOR;
}
@supports (color: currentColor) {
    a {
        color: CURRENTCOLOR;
    }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{border:1px dashed;color:currentcolor;background:linear-gradient(currentColor,CURRENTCOLOR);color:rgb(from currentColor r g b);custom:func(currentColor,CURRENTCOLOR);content:"currentColor""CURRENTCOLOR";--keyword:CURRENTCOLOR}@supports(color:currentColor){a{color:currentcolor}}
```

## prints {"mode":"copy"}: code

```
a {
  border: 1px dashed currentColor;
  color: currentcolor;
  background: linear-gradient(currentColor, CURRENTCOLOR);
  color: rgb(from currentColor r g b);
  custom: func(currentColor, CURRENTCOLOR);
  content: "currentColor" "CURRENTCOLOR";
  --keyword: CURRENTCOLOR;
}
@supports (color: currentColor) { a { color: CURRENTCOLOR; } }

```
