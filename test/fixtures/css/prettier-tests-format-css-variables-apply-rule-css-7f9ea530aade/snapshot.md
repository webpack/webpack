## tokenizes: tokens

```
comment[0,63|2,61|0,2]/* whitespace[63,65] colon[65,66] ident[66,70] whitespace[70,71] left-curly-bracket[71,72] whitespace[72,75] ident[75,90] colon[90,91] whitespace[91,92] left-curly-bracket[92,93] whitespace[93,98] ident[98,114] colon[114,115] whitespace[115,116] function[116,120|116,119] number[120,123]integer comma[123,124] whitespace[124,125] percentage[125,128|125,127]integer comma[128,129] whitespace[129,130] percentage[130,133|130,132]integer right-parenthesis[133,134] semicolon[134,135] whitespace[135,140] ident[140,153] colon[153,154] whitespace[154,155] dimension[155,158|155,156|156,158]integer semicolon[158,159] whitespace[159,164] ident[164,170] colon[170,171] whitespace[171,172] dimension[172,175|172,173|173,175]integer whitespace[175,176] ident[176,181] whitespace[181,182] function[182,186|182,185] ident[186,199] whitespace[199,200] ident[200,204] right-parenthesis[204,205] semicolon[205,206] whitespace[206,209] right-curly-bracket[209,210] semicolon[210,211] whitespace[211,214] ident[214,235] colon[235,236] whitespace[236,237] left-curly-bracket[237,238] whitespace[238,243] ident[243,248] colon[248,249] whitespace[249,250] ident[250,255] semicolon[255,256] whitespace[256,259] right-curly-bracket[259,260] semicolon[260,261] whitespace[261,262] right-curly-bracket[262,263] whitespace[263,265] colon[265,266] ident[266,270] whitespace[270,271] left-curly-bracket[271,272] whitespace[272,275] ident[275,289] colon[289,290] whitespace[290,291] left-curly-bracket[291,292] ident[292,297] colon[297,298] ident[298,301] semicolon[301,302] right-curly-bracket[302,303] whitespace[303,304] right-curly-bracket[304,305] whitespace[305,307] colon[307,308] ident[308,312] whitespace[312,313] left-curly-bracket[313,314] whitespace[314,317] ident[317,336] colon[336,337] whitespace[337,338] left-curly-bracket[338,339] whitespace[339,342] ident[342,347] colon[347,348] ident[348,351] semicolon[351,352] right-curly-bracket[352,353] whitespace[353,354] comment[354,371|356,369|354,356]/* whitespace[371,374] ident[374,388] colon[388,389] whitespace[389,390] ident[390,394] semicolon[394,395] whitespace[395,396] right-curly-bracket[396,397] whitespace[397,399] colon[399,400] ident[400,404] whitespace[404,405] left-curly-bracket[405,406] whitespace[406,409] ident[409,428] colon[428,429] whitespace[429,430] left-curly-bracket[430,431] whitespace[431,434] ident[434,439] colon[439,440] ident[440,443] semicolon[443,444] right-curly-bracket[444,445] whitespace[445,446] comment[446,463|448,461|446,448]/* whitespace[463,466] ident[466,497] colon[497,498] whitespace[498,499] left-curly-bracket[499,500] whitespace[500,505] ident[505,510] colon[510,511] ident[511,514] semicolon[514,515] whitespace[515,518] right-curly-bracket[518,519] semicolon[519,520] whitespace[520,521] right-curly-bracket[521,522] whitespace[522,523] end=523
```

## parses: tree

```
Stylesheet[63,523]
  rules[0]: QualifiedRule[65,263] block[71,263]
    prelude[0]: Colon[65,66] value=":"
    prelude[1]: Ident[66,70] value="root"
    prelude[2]: Whitespace[70,71] value=" "
    declarations[0]: Declaration[75,210] name="--toolbar-theme" name[75,90] value[92,210]
      value: SimpleBlock[92,210] value="{"
        value[0]: Whitespace[93,98] value="\n    "
        value[1]: Ident[98,114] value="background-color"
        value[2]: Colon[114,115] value=":"
        value[3]: Whitespace[115,116] value=" "
        value[4]: Function[116,134] name="hsl" name[116,119]
          value[0]: Number[120,123] value=120 integer value[120,123]
          value[1]: Comma[123,124] value=","
          value[2]: Whitespace[124,125] value=" "
          value[3]: Percentage[125,128] value=70 integer value[125,127]
          value[4]: Comma[128,129] value=","
          value[5]: Whitespace[129,130] value=" "
          value[6]: Percentage[130,133] value=95 integer value[130,132]
        value[5]: Semicolon[134,135] value=";"
        value[6]: Whitespace[135,140] value="\n    "
        value[7]: Ident[140,153] value="border-radius"
        value[8]: Colon[153,154] value=":"
        value[9]: Whitespace[154,155] value=" "
        value[10]: Dimension[155,158] name="px" value=4 integer name[156,158] value[155,156]
        value[11]: Semicolon[158,159] value=";"
        value[12]: Whitespace[159,164] value="\n    "
        value[13]: Ident[164,170] value="border"
        value[14]: Colon[170,171] value=":"
        value[15]: Whitespace[171,172] value=" "
        value[16]: Dimension[172,175] name="px" value=1 integer name[173,175] value[172,173]
        value[17]: Whitespace[175,176] value=" "
        value[18]: Ident[176,181] value="solid"
        value[19]: Whitespace[181,182] value=" "
        value[20]: Function[182,205] name="var" name[182,185]
          value[0]: Ident[186,199] value="--theme-color"
          value[1]: Whitespace[199,200] value=" "
          value[2]: Ident[200,204] value="late"
        value[21]: Semicolon[205,206] value=";"
        value[22]: Whitespace[206,209] value="\n  "
    declarations[1]: Declaration[214,260] name="--toolbar-title-theme" name[214,235] value[237,260]
      value: SimpleBlock[237,260] value="{"
        value[0]: Whitespace[238,243] value="\n    "
        value[1]: Ident[243,248] value="color"
        value[2]: Colon[248,249] value=":"
        value[3]: Whitespace[249,250] value=" "
        value[4]: Ident[250,255] value="green"
        value[5]: Semicolon[255,256] value=";"
        value[6]: Whitespace[256,259] value="\n  "
  rules[1]: QualifiedRule[265,305] block[271,305]
    prelude[0]: Colon[265,266] value=":"
    prelude[1]: Ident[266,270] value="root"
    prelude[2]: Whitespace[270,271] value=" "
    declarations: Declaration[275,304] name="--without-semi" name[275,289] value[291,303]
      value: SimpleBlock[291,303] value="{"
        value[0]: Ident[292,297] value="color"
        value[1]: Colon[297,298] value=":"
        value[2]: Ident[298,301] value="red"
        value[3]: Semicolon[301,302] value=";"
  rules[2]: QualifiedRule[307,397] block[313,397]
    prelude[0]: Colon[307,308] value=":"
    prelude[1]: Ident[308,312] value="root"
    prelude[2]: Whitespace[312,313] value=" "
    declarations: Declaration[317,394] name="--like-a-apply-rule" name[317,336] value[338,394]
      value[0]: SimpleBlock[338,353] value="{"
        value[0]: Whitespace[339,342] value="\n  "
        value[1]: Ident[342,347] value="color"
        value[2]: Colon[347,348] value=":"
        value[3]: Ident[348,351] value="red"
        value[4]: Semicolon[351,352] value=";"
      value[1]: Whitespace[353,354] value=" "
      value[2]: Whitespace[371,374] value="\n  "
      value[3]: Ident[374,388] value="--another-prop"
      value[4]: Colon[388,389] value=":"
      value[5]: Whitespace[389,390] value=" "
      value[6]: Ident[390,394] value="blue"
  rules[3]: QualifiedRule[399,522] block[405,522]
    prelude[0]: Colon[399,400] value=":"
    prelude[1]: Ident[400,404] value="root"
    prelude[2]: Whitespace[404,405] value=" "
    declarations: Declaration[409,519] name="--like-a-apply-rule" name[409,428] value[430,519]
      value[0]: SimpleBlock[430,445] value="{"
        value[0]: Whitespace[431,434] value="\n  "
        value[1]: Ident[434,439] value="color"
        value[2]: Colon[439,440] value=":"
        value[3]: Ident[440,443] value="red"
        value[4]: Semicolon[443,444] value=";"
      value[1]: Whitespace[445,446] value=" "
      value[2]: Whitespace[463,466] value="\n  "
      value[3]: Ident[466,497] value="--another-one-like-a-apply-rule"
      value[4]: Colon[497,498] value=":"
      value[5]: Whitespace[498,499] value=" "
      value[6]: SimpleBlock[499,519] value="{"
        value[0]: Whitespace[500,505] value="\n    "
        value[1]: Ident[505,510] value="color"
        value[2]: Colon[510,511] value=":"
        value[3]: Ident[511,514] value="red"
        value[4]: Semicolon[514,515] value=";"
        value[5]: Whitespace[515,518] value="\n  "
```

## prints {"mode":"beautify"}: code

```
/* http://tabatkins.github.io/specs/css-apply-rule/#defining */

:root {
  --toolbar-theme: {
    background-color: hsl(120, 70%, 95%);
    border-radius: 4px;
    border: 1px solid var(--theme-color late);
  };
  --toolbar-title-theme: {
    color: green;
  };
}

:root {
  --without-semi: {
    color: red;
  };
}

:root {
  --like-a-apply-rule: {
  color:red;} /* no semi here*/
  --another-prop: blue;
}

:root {
  --like-a-apply-rule: {
  color:red;} /* no semi here*/
  --another-one-like-a-apply-rule: {
    color:red;
  };
}

```

## prints {"mode":"minify"}: code

```
:root{--toolbar-theme:{background-color: hsl(120,70%,95%); border-radius: 4px; border: 1px solid var(--theme-color late);};--toolbar-title-theme:{color: green;}}:root{--without-semi:{color:red;}}:root{--like-a-apply-rule:{color:red;}--another-prop: blue}:root{--like-a-apply-rule:{color:red;}--another-one-like-a-apply-rule:{color:red;}}
```

## prints {"mode":"copy"}: code

```
/* http://tabatkins.github.io/specs/css-apply-rule/#defining */

:root {
  --toolbar-theme: {
    background-color: hsl(120, 70%, 95%);
    border-radius: 4px;
    border: 1px solid var(--theme-color late);
  };
  --toolbar-title-theme: {
    color: green;
  };
}

:root {
  --without-semi: {color:red;}
}

:root {
  --like-a-apply-rule: {
  color:red;} /* no semi here*/
  --another-prop: blue;
}

:root {
  --like-a-apply-rule: {
  color:red;} /* no semi here*/
  --another-one-like-a-apply-rule: {
    color:red;
  };
}

```
