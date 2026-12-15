## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,13] ident[13,17] colon[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,29] ident[29,35] colon[35,36] whitespace[36,37] ident[37,44] semicolon[44,45] whitespace[45,54] ident[54,58] colon[58,59] whitespace[59,60] dimension[60,64|60,62|62,64]integer semicolon[64,65] whitespace[65,74] ident[74,80] colon[80,81] whitespace[81,82] ident[82,86] semicolon[86,87] whitespace[87,92] right-curly-bracket[92,93] whitespace[93,94] right-curly-bracket[94,95] whitespace[95,97] delim[97,98] ident[98,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,110] ident[110,114] colon[114,115] whitespace[115,116] dimension[116,120|116,118|118,120]integer delim[120,121] dimension[121,125|121,123|123,125]integer whitespace[125,126] ident[126,133] whitespace[133,134] left-curly-bracket[134,135] whitespace[135,144] ident[144,150] colon[150,151] whitespace[151,152] ident[152,156] semicolon[156,157] whitespace[157,162] right-curly-bracket[162,163] whitespace[163,164] right-curly-bracket[164,165] whitespace[165,166] end=166
```

## parses: tree

```
Stylesheet[0,166]
  rules[0]: QualifiedRule[0,95] block[7,95]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="funky"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[13,94] name="font" name[13,17] value[19,93]
      value: SimpleBlock[19,93] value="{"
        value[0]: Whitespace[20,29] value="\n        "
        value[1]: Ident[29,35] value="family"
        value[2]: Colon[35,36] value=":"
        value[3]: Whitespace[36,37] value=" "
        value[4]: Ident[37,44] value="fantasy"
        value[5]: Semicolon[44,45] value=";"
        value[6]: Whitespace[45,54] value="\n        "
        value[7]: Ident[54,58] value="size"
        value[8]: Colon[58,59] value=":"
        value[9]: Whitespace[59,60] value=" "
        value[10]: Dimension[60,64] name="em" value=30 integer name[62,64] value[60,62]
        value[11]: Semicolon[64,65] value=";"
        value[12]: Whitespace[65,74] value="\n        "
        value[13]: Ident[74,80] value="weight"
        value[14]: Colon[80,81] value=":"
        value[15]: Whitespace[81,82] value=" "
        value[16]: Ident[82,86] value="bold"
        value[17]: Semicolon[86,87] value=";"
        value[18]: Whitespace[87,92] value="\n    "
  rules[1]: QualifiedRule[97,165] block[104,165]
    prelude[0]: Delim[97,98] value="."
    prelude[1]: Ident[98,103] value="funky"
    prelude[2]: Whitespace[103,104] value=" "
    rules: QualifiedRule[110,163] block[134,163]
      prelude[0]: Ident[110,114] value="font"
      prelude[1]: Colon[114,115] value=":"
      prelude[2]: Whitespace[115,116] value=" "
      prelude[3]: Dimension[116,120] name="px" value=20 integer name[118,120] value[116,118]
      prelude[4]: Delim[120,121] value="/"
      prelude[5]: Dimension[121,125] name="px" value=24 integer name[123,125] value[121,123]
      prelude[6]: Whitespace[125,126] value=" "
      prelude[7]: Ident[126,133] value="fantasy"
      prelude[8]: Whitespace[133,134] value=" "
      declarations: Declaration[144,156] name="weight" name[144,150] value[152,156]
        value: Ident[152,156] value="bold"
```

## prints {"mode":"beautify"}: code

```
.funky {
  font: {
        family: fantasy;
        size: 30em;
        weight: bold;
    };
}
.funky {
  font: 20px/24px fantasy {
    weight: bold;
  }
}
```

## prints {"mode":"minify"}: code

```
.funky{font:{family: fantasy; size: 30em; weight: bold;}}.funky{font: 20px/24px fantasy{weight:bold}}
```

## prints {"mode":"copy"}: code

```
.funky {
    font: {
        family: fantasy;
        size: 30em;
        weight: bold;
    }
}

.funky {
    font: 20px/24px fantasy {
        weight: bold;
    }
}

```
