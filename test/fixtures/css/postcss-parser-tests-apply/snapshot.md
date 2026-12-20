## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] ident[10,21] colon[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,29] ident[29,34] colon[34,35] whitespace[35,36] number[36,37]integer semicolon[37,38] whitespace[38,43] ident[43,49] colon[49,50] whitespace[50,51] number[51,52]integer semicolon[52,53] whitespace[53,56] right-curly-bracket[56,57] semicolon[57,58] whitespace[58,61] ident[61,73] colon[73,74] whitespace[74,75] left-curly-bracket[75,76] whitespace[76,81] ident[81,86] colon[86,87] whitespace[87,88] dimension[88,92|88,90|90,92]integer semicolon[92,93] whitespace[93,98] ident[98,104] colon[104,105] whitespace[105,106] dimension[106,110|106,108|108,110]integer semicolon[110,111] whitespace[111,114] right-curly-bracket[114,115] whitespace[115,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,122] end=122
```

## parses: tree

```
Stylesheet[0,122]
  rules: QualifiedRule[0,121] block[6,121]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[10,57] name="--zero-size" name[10,21] value[23,57]
      value: SimpleBlock[23,57] value="{"
        value[0]: Whitespace[24,29] value="\n    "
        value[1]: Ident[29,34] value="width"
        value[2]: Colon[34,35] value=":"
        value[3]: Whitespace[35,36] value=" "
        value[4]: Number[36,37] value=0 integer value[36,37]
        value[5]: Semicolon[37,38] value=";"
        value[6]: Whitespace[38,43] value="\n    "
        value[7]: Ident[43,49] value="height"
        value[8]: Colon[49,50] value=":"
        value[9]: Whitespace[50,51] value=" "
        value[10]: Number[51,52] value=0 integer value[51,52]
        value[11]: Semicolon[52,53] value=";"
        value[12]: Whitespace[53,56] value="\n  "
    declarations[1]: Declaration[61,118] name="--small-icon" name[61,73] value[75,115]
      value: SimpleBlock[75,115] value="{"
        value[0]: Whitespace[76,81] value="\n    "
        value[1]: Ident[81,86] value="width"
        value[2]: Colon[86,87] value=":"
        value[3]: Whitespace[87,88] value=" "
        value[4]: Dimension[88,92] name="px" value=16 integer name[90,92] value[88,90]
        value[5]: Semicolon[92,93] value=";"
        value[6]: Whitespace[93,98] value="\n    "
        value[7]: Ident[98,104] value="height"
        value[8]: Colon[104,105] value=":"
        value[9]: Whitespace[105,106] value=" "
        value[10]: Dimension[106,110] name="px" value=16 integer name[108,110] value[106,108]
        value[11]: Semicolon[110,111] value=";"
        value[12]: Whitespace[111,114] value="\n  "
```

## prints {"mode":"beautify"}: code

```
:root {
  --zero-size: {
    width: 0;
    height: 0;
  };
  --small-icon: {
    width: 16px;
    height: 16px;
  };
}

```

## prints {"mode":"minify"}: code

```
:root{--zero-size:{width: 0; height: 0;};--small-icon:{width: 16px; height: 16px;}}
```

## prints {"mode":"copy"}: code

```
:root {
  --zero-size: {
    width: 0;
    height: 0;
  };
  --small-icon: {
    width: 16px;
    height: 16px;
  }
  ;
}

```
