## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,37] colon[37,38] number[38,39]integer semicolon[39,40] ident[40,53] colon[53,54] number[54,55]integer semicolon[55,56] ident[56,74] colon[74,75] number[75,76]integer semicolon[76,77] ident[77,87] colon[87,88] number[88,89]integer semicolon[89,90] ident[90,93] colon[93,94] number[94,95]integer semicolon[95,96] ident[96,101] colon[101,102] number[102,103]integer semicolon[103,104] ident[104,107] colon[107,108] number[108,109]integer semicolon[109,110] ident[110,111] colon[111,112] number[112,113]integer semicolon[113,114] ident[114,119] colon[119,120] number[120,121]integer semicolon[121,122] ident[122,125] colon[125,126] number[126,127]integer right-curly-bracket[127,128] end=128
```

## parses: tree

```
Stylesheet[0,128]
  rules: QualifiedRule[0,128] block[1,128]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="color" name[2,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
    declarations[1]: Declaration[10,17] name="COLOR" name[10,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
    declarations[2]: Declaration[18,27] name="color" name[18,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
    declarations[3]: Declaration[28,39] name="word-wrap" name[28,37] value[38,39]
      value: Number[38,39] value=1 integer value[38,39]
    declarations[4]: Declaration[40,55] name="overflow-wrap" name[40,53] value[54,55]
      value: Number[54,55] value=1 integer value[54,55]
    declarations[5]: Declaration[56,76] name="-webkit-transition" name[56,74] value[75,76]
      value: Number[75,76] value=1 integer value[75,76]
    declarations[6]: Declaration[77,89] name="transition" name[77,87] value[88,89]
      value: Number[88,89] value=1 integer value[88,89]
    declarations[7]: Declaration[90,95] name="--x" name[90,93] value[94,95]
      value: Number[94,95] value=1 integer value[94,95]
    declarations[8]: Declaration[96,103] name="--y" name[96,101] value[102,103]
      value: Number[102,103] value=1 integer value[102,103]
    declarations[9]: Declaration[104,109] name="foo" name[104,107] value[108,109]
      value: Number[108,109] value=1 integer value[108,109]
    declarations[10]: Declaration[110,113] name="é" name[110,111] value[112,113]
      value: Number[112,113] value=1 integer value[112,113]
    declarations[11]: Declaration[114,121] name="value" name[114,119] value[120,121]
      value: Number[120,121] value=1 integer value[120,121]
    declarations[12]: Declaration[122,127] name="gab" name[122,125] value[126,127]
      value: Number[126,127] value=1 integer value[126,127]
```

## prints {"mode":"beautify"}: code

```
a {
  color: 1;
  color: 1;
  c\6flor: 1;
  word-wrap: 1;
  overflow-wrap: 1;
  -webkit-transition: 1;
  transition: 1;
  --x: 1;
  \2d-y: 1;
  foo: 1;
  é: 1;
  value: 1;
  gab: 1;
}

```

## prints {"mode":"minify"}: code

```
a{color:1;word-wrap:1;overflow-wrap:1;-webkit-transition:1;transition:1;--x:1;--y:1;foo:1;é:1;value:1;gab:1}
```

## prints {"mode":"copy"}: code

```
a{color:1;COLOR:1;c\6flor:1;word-wrap:1;overflow-wrap:1;-webkit-transition:1;transition:1;--x:1;\2d-y:1;foo:1;é:1;value:1;gab:1}
```
