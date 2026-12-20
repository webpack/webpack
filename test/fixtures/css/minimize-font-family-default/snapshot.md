## tokenizes: tokens

```
comment[0,79|2,77|0,2]/* whitespace[79,80] delim[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,96] colon[96,97] whitespace[97,98] string[98,107|99,106] comma[107,108] whitespace[108,109] ident[109,114] whitespace[114,115] right-curly-bracket[115,116] whitespace[116,117] comment[117,148|119,146|117,119]/* whitespace[148,149] delim[149,150] ident[150,151] whitespace[151,152] left-curly-bracket[152,153] whitespace[153,154] ident[154,165] colon[165,166] whitespace[166,167] string[167,176|168,175] comma[176,177] whitespace[177,178] ident[178,183] whitespace[183,184] right-curly-bracket[184,185] whitespace[185,186] comment[186,248|188,246|186,188]/* whitespace[248,249] at-keyword[249,259|250,259] whitespace[259,260] left-curly-bracket[260,261] whitespace[261,262] ident[262,273] colon[273,274] whitespace[274,275] string[275,284|276,283] semicolon[284,285] whitespace[285,286] ident[286,289] colon[289,290] whitespace[290,291] url[291,303|295,302] whitespace[303,304] right-curly-bracket[304,305] whitespace[305,306] comment[306,379|308,377|306,308]/* whitespace[379,380] delim[380,381] ident[381,382] whitespace[382,383] left-curly-bracket[383,384] whitespace[384,385] ident[385,396] colon[396,397] whitespace[397,398] string[398,408|399,407] comma[408,409] whitespace[409,410] ident[410,415] whitespace[415,416] right-curly-bracket[416,417] whitespace[417,418] end=418
```

## parses: tree

```
Stylesheet[79,418]
  rules[0]: QualifiedRule[80,116] block[83,116]
    prelude[0]: Delim[80,81] value="."
    prelude[1]: Ident[81,82] value="a"
    prelude[2]: Whitespace[82,83] value=" "
    declarations: Declaration[85,115] name="font-family" name[85,96] value[98,114]
      value[0]: String[98,107] value="default" value[99,106]
      value[1]: Comma[107,108] value=","
      value[2]: Whitespace[108,109] value=" "
      value[3]: Ident[109,114] value="serif"
  rules[1]: QualifiedRule[149,185] block[152,185]
    prelude[0]: Delim[149,150] value="."
    prelude[1]: Ident[150,151] value="b"
    prelude[2]: Whitespace[151,152] value=" "
    declarations: Declaration[154,184] name="font-family" name[154,165] value[167,183]
      value[0]: String[167,176] value="Default" value[168,175]
      value[1]: Comma[176,177] value=","
      value[2]: Whitespace[177,178] value=" "
      value[3]: Ident[178,183] value="serif"
  rules[2]: AtRule[249,305] name="font-face" name[250,259] block[260,305]
    prelude: Whitespace[259,260] value=" "
    declarations[0]: Declaration[262,284] name="font-family" name[262,273] value[275,284]
      value: String[275,284] value="default" value[276,283]
    declarations[1]: Declaration[286,304] name="src" name[286,289] value[291,303]
      value: Url[291,303] value="a.woff2" value[295,302]
  rules[3]: QualifiedRule[380,417] block[383,417]
    prelude[0]: Delim[380,381] value="."
    prelude[1]: Ident[381,382] value="c"
    prelude[2]: Whitespace[382,383] value=" "
    declarations: Declaration[385,416] name="font-family" name[385,396] value[398,415]
      value[0]: String[398,408] value="Defaults" value[399,407]
      value[1]: Comma[408,409] value=","
      value[2]: Whitespace[409,410] value=" "
      value[3]: Ident[410,415] value="serif"
```

## prints {"mode":"beautify"}: code

```
/*! declined: `default` is reserved, so a family spelled so keeps its quotes */
.a {
  font-family: "default", serif;
}
/*! declined: ...in any case */
.b {
  font-family: "Default", serif;
}
/*! declined: ...and as the family an `@font-face` declares */
@font-face {
  font-family: "default";
  src: url(a.woff2);
}
/*! font-family: a name only containing the word is unquoted as before */
.c {
  font-family: "Defaults", serif;
}

```

## prints {"mode":"minify"}: code

```
/*! declined: `default` is reserved, so a family spelled so keeps its quotes */.a{font-family:"default",serif}/*! declined: ...in any case */.b{font-family:"Default",serif}/*! declined: ...and as the family an `@font-face` declares */@font-face{font-family:"default";src:url(a.woff2)}/*! font-family: a name only containing the word is unquoted as before */.c{font-family:Defaults,serif}
```

## prints {"mode":"copy"}: code

```
/*! declined: `default` is reserved, so a family spelled so keeps its quotes */
.a { font-family: "default", serif }
/*! declined: ...in any case */
.b { font-family: "Default", serif }
/*! declined: ...and as the family an `@font-face` declares */
@font-face { font-family: "default"; src: url(a.woff2) }
/*! font-family: a name only containing the word is unquoted as before */
.c { font-family: "Defaults", serif }

```
