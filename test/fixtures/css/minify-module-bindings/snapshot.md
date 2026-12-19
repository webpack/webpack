## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,23] right-curly-bracket[23,24] whitespace[24,25] colon[25,26] function[26,33|26,32] string[33,36|34,35] right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,41] colon[41,42] ident[42,43] right-curly-bracket[43,44] whitespace[44,45] colon[45,46] comment[46,51|48,49|46,48]/* whitespace[51,52] function[52,59|52,58] string[59,62|60,61] right-parenthesis[62,63] left-curly-bracket[63,64] ident[64,69] colon[69,70] ident[70,71] right-curly-bracket[71,72] whitespace[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Ident[8,11] value="Big"
    declarations[1]: Declaration[12,23] name="color" name[12,17] value[18,23]
      value: Ident[18,23] value="Theme"
  rules[1]: QualifiedRule[25,44] block[37,44]
    prelude[0]: Colon[25,26] value=":"
    prelude[1]: Function[26,37] name="import" name[26,32]
      value: String[33,36] value="x" value[34,35]
    declarations: Declaration[38,43] name="Big" name[38,41] value[42,43]
      value: Ident[42,43] value="y"
  rules[2]: QualifiedRule[45,72] block[63,72]
    prelude[0]: Colon[45,46] value=":"
    prelude[1]: Whitespace[51,52] value=" "
    prelude[2]: Function[52,63] name="import" name[52,58]
      value: String[59,62] value="t" value[60,61]
    declarations: Declaration[64,71] name="Theme" name[64,69] value[70,71]
      value: Ident[70,71] value="z"
```

## prints {"mode":"beautify"}: code

```
a {
  width: Big;
  color: Theme;
}
:import("x") {
  Big: y;
}
:/*c*/ import("t") {
  Theme: z;
}

```

## prints {"mode":"minify"}: code

```
a{color:Theme;width:Big}:import("x"){Big:y}: import("t"){Theme:z}
```

## prints {"mode":"copy"}: code

```
a{width:Big;color:Theme}
:import("x"){Big:y}
:/*c*/ import("t"){Theme:z}

```
