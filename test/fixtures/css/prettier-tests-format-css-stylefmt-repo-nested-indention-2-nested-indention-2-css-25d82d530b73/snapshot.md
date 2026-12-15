## tokenizes: tokens

```
delim[0,1] ident[1,13] left-curly-bracket[13,14] whitespace[14,19] ident[19,26] colon[26,27] whitespace[27,28] ident[28,32] semicolon[32,33] whitespace[33,38] ident[38,43] colon[43,44] whitespace[44,45] percentage[45,49|45,48]integer semicolon[49,50] whitespace[50,55] ident[55,61] colon[61,62] whitespace[62,63] number[63,64]integer semicolon[64,65] whitespace[65,70] ident[70,77] colon[77,78] whitespace[78,79] number[79,80]integer semicolon[80,81] whitespace[81,86] ident[86,100] colon[100,101] whitespace[101,102] ident[102,108] semicolon[108,109] whitespace[109,114] ident[114,125] colon[125,126] whitespace[126,127] ident[127,134] semicolon[134,135] whitespace[135,140] ident[140,155] colon[155,156] whitespace[156,157] ident[157,167] semicolon[167,168] whitespace[168,174] delim[174,175] ident[175,180] comma[180,181] whitespace[181,182] delim[182,183] ident[183,189] comma[189,190] whitespace[190,191] delim[191,192] ident[192,198] comma[198,199] whitespace[199,200] delim[200,201] ident[201,208] left-curly-bracket[208,209] whitespace[209,218] ident[218,225] colon[225,226] whitespace[226,227] ident[227,231] semicolon[231,232] whitespace[232,241] ident[241,246] colon[246,247] whitespace[247,248] percentage[248,252|248,251]integer semicolon[252,253] whitespace[253,262] ident[262,268] colon[268,269] whitespace[269,270] number[270,271]integer semicolon[271,272] whitespace[272,281] ident[281,288] colon[288,289] whitespace[289,290] number[290,291]integer semicolon[291,292] whitespace[292,301] ident[301,315] colon[315,316] whitespace[316,317] ident[317,320] semicolon[320,321] whitespace[321,330] ident[330,341] colon[341,342] whitespace[342,343] ident[343,349] semicolon[349,350] whitespace[350,359] ident[359,374] colon[374,375] whitespace[375,376] ident[376,386] semicolon[386,387] whitespace[387,392] right-curly-bracket[392,393] whitespace[393,394] right-curly-bracket[394,395] whitespace[395,396] end=396
```

## parses: tree

```
Stylesheet[0,396]
  rules: QualifiedRule[0,395] block[13,395]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,13] value="y-photo-grid"
    declarations[0]: Declaration[19,32] name="display" name[19,26] value[28,32]
      value: Ident[28,32] value="flex"
    declarations[1]: Declaration[38,49] name="width" name[38,43] value[45,49]
      value: Percentage[45,49] value=100 integer value[45,48]
    declarations[2]: Declaration[55,64] name="margin" name[55,61] value[63,64]
      value: Number[63,64] value=0 integer value[63,64]
    declarations[3]: Declaration[70,80] name="padding" name[70,77] value[79,80]
      value: Number[79,80] value=0 integer value[79,80]
    declarations[4]: Declaration[86,108] name="flex-direction" name[86,100] value[102,108]
      value: Ident[102,108] value="column"
    declarations[5]: Declaration[114,134] name="align-items" name[114,125] value[127,134]
      value: Ident[127,134] value="stretch"
    declarations[6]: Declaration[140,167] name="justify-content" name[140,155] value[157,167]
      value: Ident[157,167] value="flex-start"
    rules: QualifiedRule[174,393] block[208,393]
      prelude[0]: Delim[174,175] value="&"
      prelude[1]: Ident[175,180] value="__row"
      prelude[2]: Comma[180,181] value=","
      prelude[3]: Whitespace[181,182] value=" "
      prelude[4]: Delim[182,183] value="&"
      prelude[5]: Ident[183,189] value="__item"
      prelude[6]: Comma[189,190] value=","
      prelude[7]: Whitespace[190,191] value=" "
      prelude[8]: Delim[191,192] value="&"
      prelude[9]: Ident[192,198] value="__link"
      prelude[10]: Comma[198,199] value=","
      prelude[11]: Whitespace[199,200] value=" "
      prelude[12]: Delim[200,201] value="&"
      prelude[13]: Ident[201,208] value="__image"
      declarations[0]: Declaration[218,231] name="display" name[218,225] value[227,231]
        value: Ident[227,231] value="flex"
      declarations[1]: Declaration[241,252] name="width" name[241,246] value[248,252]
        value: Percentage[248,252] value=100 integer value[248,251]
      declarations[2]: Declaration[262,271] name="margin" name[262,268] value[270,271]
        value: Number[270,271] value=0 integer value[270,271]
      declarations[3]: Declaration[281,291] name="padding" name[281,288] value[290,291]
        value: Number[290,291] value=0 integer value[290,291]
      declarations[4]: Declaration[301,320] name="flex-direction" name[301,315] value[317,320]
        value: Ident[317,320] value="row"
      declarations[5]: Declaration[330,349] name="align-items" name[330,341] value[343,349]
        value: Ident[343,349] value="center"
      declarations[6]: Declaration[359,386] name="justify-content" name[359,374] value[376,386]
        value: Ident[376,386] value="flex-start"
```

## prints {"mode":"beautify"}: code

```
.y-photo-grid {
  display: flex;
  width: 100%;
  margin: 0;
  padding: 0;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;

  &__row,
  &__item,
  &__link,
  &__image {
    display: flex;
    width: 100%;
    margin: 0;
    padding: 0;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
  }
}

```

## prints {"mode":"minify"}: code

```
.y-photo-grid{display:flex;width:100%;margin:0;padding:0;flex-direction:column;align-items:stretch;justify-content:flex-start;&__image,&__item,&__link,&__row{flex-direction:row;align-items:center;justify-content:flex-start;width:100%;margin:0;padding:0;display:flex}}
```

## prints {"mode":"copy"}: code

```
.y-photo-grid{
    display: flex;
    width: 100%;
    margin: 0;
    padding: 0;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;

    &__row, &__item, &__link, &__image{
        display: flex;
        width: 100%;
        margin: 0;
        padding: 0;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
    }
}

```
