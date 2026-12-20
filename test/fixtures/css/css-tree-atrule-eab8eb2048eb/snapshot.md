## tokenizes: tokens

```
at-keyword[0,20|1,20] whitespace[20,21] ident[21,34] left-curly-bracket[34,35] at-keyword[35,53|36,53] left-curly-bracket[53,54] ident[54,58] colon[58,59] number[59,60]integer semicolon[60,61] ident[61,65] colon[65,66] number[66,67]integer semicolon[67,68] ident[68,72] colon[72,73] number[73,74]integer semicolon[74,75] ident[75,80] colon[80,81] number[81,82]integer semicolon[82,83] ident[83,89] colon[89,90] number[90,91]integer semicolon[91,92] ident[92,98] colon[98,99] number[99,100]integer right-curly-bracket[100,101] at-keyword[101,110|102,110] left-curly-bracket[110,111] ident[111,115] colon[115,116] number[116,117]integer semicolon[117,118] ident[118,122] colon[122,123] number[123,124]integer semicolon[124,125] ident[125,129] colon[129,130] number[130,131]integer semicolon[131,132] ident[132,143] colon[143,144] number[144,145]integer semicolon[145,146] ident[146,160] colon[160,161] number[161,162]integer semicolon[162,163] ident[163,186] colon[186,187] number[187,188]integer right-curly-bracket[188,189] right-curly-bracket[189,190] end=190
```

## parses: tree

```
Stylesheet[0,190]
  rules: AtRule[0,190] name="font-feature-values" name[1,20] block[34,190]
    prelude[0]: Whitespace[20,21] value=" "
    prelude[1]: Ident[21,34] value="InterVariable"
    rules[0]: AtRule[35,101] name="character-variant" name[36,53] block[53,101]
      declarations[0]: Declaration[54,60] name="cv01" name[54,58] value[59,60]
        value: Number[59,60] value=1 integer value[59,60]
      declarations[1]: Declaration[61,67] name="cv02" name[61,65] value[66,67]
        value: Number[66,67] value=2 integer value[66,67]
      declarations[2]: Declaration[68,74] name="cv03" name[68,72] value[73,74]
        value: Number[73,74] value=3 integer value[73,74]
      declarations[3]: Declaration[75,82] name="alt-1" name[75,80] value[81,82]
        value: Number[81,82] value=1 integer value[81,82]
      declarations[4]: Declaration[83,91] name="open-4" name[83,89] value[90,91]
        value: Number[90,91] value=2 integer value[90,91]
      declarations[5]: Declaration[92,100] name="open-6" name[92,98] value[99,100]
        value: Number[99,100] value=3 integer value[99,100]
    rules[1]: AtRule[101,189] name="styleset" name[102,110] block[110,189]
      declarations[0]: Declaration[111,117] name="ss01" name[111,115] value[116,117]
        value: Number[116,117] value=1 integer value[116,117]
      declarations[1]: Declaration[118,124] name="ss02" name[118,122] value[123,124]
        value: Number[123,124] value=2 integer value[123,124]
      declarations[2]: Declaration[125,131] name="ss03" name[125,129] value[130,131]
        value: Number[130,131] value=3 integer value[130,131]
      declarations[3]: Declaration[132,145] name="open-digits" name[132,143] value[144,145]
        value: Number[144,145] value=1 integer value[144,145]
      declarations[4]: Declaration[146,162] name="disambiguation" name[146,160] value[161,162]
        value: Number[161,162] value=2 integer value[161,162]
      declarations[5]: Declaration[163,188] name="round-quotes-and-commas" name[163,186] value[187,188]
        value: Number[187,188] value=3 integer value[187,188]
```

## prints {"mode":"beautify"}: code

```
@font-feature-values InterVariable {
  @character-variant {
    cv01: 1;
    cv02: 2;
    cv03: 3;
    alt-1: 1;
    open-4: 2;
    open-6: 3;
  }
  @styleset {
    ss01: 1;
    ss02: 2;
    ss03: 3;
    open-digits: 1;
    disambiguation: 2;
    round-quotes-and-commas: 3;
  }
}

```

## prints {"mode":"minify"}: code

```
@font-feature-values InterVariable{@character-variant{cv01:1;cv02:2;cv03:3;alt-1:1;open-4:2;open-6:3}@styleset{ss01:1;ss02:2;ss03:3;open-digits:1;disambiguation:2;round-quotes-and-commas:3}}
```

## prints {"mode":"copy"}: code

```
@font-feature-values InterVariable{@character-variant{cv01:1;cv02:2;cv03:3;alt-1:1;open-4:2;open-6:3}@styleset{ss01:1;ss02:2;ss03:3;open-digits:1;disambiguation:2;round-quotes-and-commas:3}}
```
