## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-curly-bracket[30,31] whitespace[31,36] at-keyword[36,45|37,45] whitespace[45,46] left-curly-bracket[46,47] whitespace[47,56] ident[56,66] colon[66,67] whitespace[67,68] number[68,70]integer semicolon[70,71] whitespace[71,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] at-keyword[80,100|81,100] whitespace[100,101] ident[101,105] whitespace[105,106] ident[106,109] whitespace[109,110] left-curly-bracket[110,111] whitespace[111,112] at-keyword[112,121|113,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,134] colon[134,135] whitespace[135,136] number[136,138]integer semicolon[138,139] whitespace[139,140] right-curly-bracket[140,141] whitespace[141,142] right-curly-bracket[142,143] whitespace[143,144] at-keyword[144,164|145,164] whitespace[164,165] ident[165,169] whitespace[169,170] ident[170,173] left-curly-bracket[173,174] whitespace[174,179] at-keyword[179,188|180,188] left-curly-bracket[188,189] whitespace[189,198] ident[198,208] colon[208,209] whitespace[209,210] number[210,212]integer semicolon[212,213] whitespace[213,218] right-curly-bracket[218,219] whitespace[219,220] right-curly-bracket[220,221] whitespace[221,222] at-keyword[222,242|223,242] whitespace[242,244] ident[244,248] whitespace[248,249] ident[249,252] whitespace[252,254] left-curly-bracket[254,255] whitespace[255,260] at-keyword[260,269|261,269] whitespace[269,271] left-curly-bracket[271,272] whitespace[272,281] ident[281,291] colon[291,292] whitespace[292,293] number[293,295]integer semicolon[295,296] whitespace[296,301] right-curly-bracket[301,302] whitespace[302,303] right-curly-bracket[303,304] whitespace[304,305] at-keyword[305,325|306,325] whitespace[325,326] ident[326,330] whitespace[330,331] ident[331,334] whitespace[334,335] left-curly-bracket[335,336] whitespace[336,337] at-keyword[337,346|338,346] whitespace[346,347] left-curly-bracket[347,348] whitespace[348,349] ident[349,359] whitespace[359,360] colon[360,361] whitespace[361,362] number[362,364]integer whitespace[364,365] semicolon[365,366] whitespace[366,367] right-curly-bracket[367,368] whitespace[368,369] right-curly-bracket[369,370] whitespace[370,372] at-keyword[372,392|373,392] whitespace[392,394] ident[394,398] whitespace[398,399] ident[399,402] whitespace[402,404] left-curly-bracket[404,405] whitespace[405,407] at-keyword[407,416|408,416] whitespace[416,417] left-curly-bracket[417,418] whitespace[418,420] ident[420,430] whitespace[430,432] colon[432,433] whitespace[433,435] number[435,437]integer whitespace[437,439] semicolon[439,440] whitespace[440,442] right-curly-bracket[442,443] whitespace[443,445] right-curly-bracket[445,446] whitespace[446,447] end=447
```

## parses: tree

```
Stylesheet[0,447]
  rules[0]: AtRule[0,79] name="font-feature-values" name[1,20] block[30,79]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,25] value="Font"
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="One"
    prelude[4]: Whitespace[29,30] value=" "
    rules: AtRule[36,77] name="styleset" name[37,45] block[46,77]
      prelude: Whitespace[45,46] value=" "
      declarations: Declaration[56,70] name="nice-style" name[56,66] value[68,70]
        value: Number[68,70] value=12 integer value[68,70]
  rules[1]: AtRule[80,143] name="font-feature-values" name[81,100] block[110,143]
    prelude[0]: Whitespace[100,101] value=" "
    prelude[1]: Ident[101,105] value="Font"
    prelude[2]: Whitespace[105,106] value=" "
    prelude[3]: Ident[106,109] value="One"
    prelude[4]: Whitespace[109,110] value=" "
    rules: AtRule[112,141] name="styleset" name[113,121] block[122,141]
      prelude: Whitespace[121,122] value=" "
      declarations: Declaration[124,138] name="nice-style" name[124,134] value[136,138]
        value: Number[136,138] value=12 integer value[136,138]
  rules[2]: AtRule[144,221] name="font-feature-values" name[145,164] block[173,221]
    prelude[0]: Whitespace[164,165] value=" "
    prelude[1]: Ident[165,169] value="Font"
    prelude[2]: Whitespace[169,170] value=" "
    prelude[3]: Ident[170,173] value="One"
    rules: AtRule[179,219] name="styleset" name[180,188] block[188,219]
      declarations: Declaration[198,212] name="nice-style" name[198,208] value[210,212]
        value: Number[210,212] value=12 integer value[210,212]
  rules[3]: AtRule[222,304] name="font-feature-values" name[223,242] block[254,304]
    prelude[0]: Whitespace[242,244] value="  "
    prelude[1]: Ident[244,248] value="Font"
    prelude[2]: Whitespace[248,249] value=" "
    prelude[3]: Ident[249,252] value="One"
    prelude[4]: Whitespace[252,254] value="  "
    rules: AtRule[260,302] name="styleset" name[261,269] block[271,302]
      prelude: Whitespace[269,271] value="  "
      declarations: Declaration[281,295] name="nice-style" name[281,291] value[293,295]
        value: Number[293,295] value=12 integer value[293,295]
  rules[4]: AtRule[305,370] name="font-feature-values" name[306,325] block[335,370]
    prelude[0]: Whitespace[325,326] value="\n"
    prelude[1]: Ident[326,330] value="Font"
    prelude[2]: Whitespace[330,331] value=" "
    prelude[3]: Ident[331,334] value="One"
    prelude[4]: Whitespace[334,335] value="\n"
    rules: AtRule[337,368] name="styleset" name[338,346] block[347,368]
      prelude: Whitespace[346,347] value="\n"
      declarations: Declaration[349,365] name="nice-style" name[349,359] value[362,364]
        value: Number[362,364] value=12 integer value[362,364]
  rules[5]: AtRule[372,446] name="font-feature-values" name[373,392] block[404,446]
    prelude[0]: Whitespace[392,394] value="\n\n"
    prelude[1]: Ident[394,398] value="Font"
    prelude[2]: Whitespace[398,399] value=" "
    prelude[3]: Ident[399,402] value="One"
    prelude[4]: Whitespace[402,404] value="\n\n"
    rules: AtRule[407,443] name="styleset" name[408,416] block[417,443]
      prelude: Whitespace[416,417] value="\n"
      declarations: Declaration[420,439] name="nice-style" name[420,430] value[435,437]
        value: Number[435,437] value=12 integer value[435,437]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}
@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}

@font-feature-values Font One {
  @styleset {
    nice-style: 12;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values Font One{@styleset{nice-style:12}}@font-feature-values Font One{@styleset{nice-style:12}}@font-feature-values Font One{@styleset{nice-style:12}}@font-feature-values Font One{@styleset{nice-style:12}}@font-feature-values Font One{@styleset{nice-style:12}}@font-feature-values Font One{@styleset{nice-style:12}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values Font One {
    @styleset {
        nice-style: 12;
    }
}
@font-feature-values Font One {
@styleset {
nice-style: 12;
}
}
@font-feature-values Font One{
    @styleset{
        nice-style: 12;
    }
}
@font-feature-values  Font One  {
    @styleset  {
        nice-style: 12;
    }
}
@font-feature-values
Font One
{
@styleset
{
nice-style
:
12
;
}
}

@font-feature-values

Font One

{

@styleset
{

nice-style

:

12

;

}

}

```
