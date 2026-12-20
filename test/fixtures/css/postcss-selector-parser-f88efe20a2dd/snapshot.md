## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,13|7,12] right-square-bracket[13,14] left-square-bracket[14,15] ident[15,19] delim[19,20] string[20,24|21,23] right-square-bracket[24,25] comma[25,26] left-square-bracket[26,27] ident[27,31] delim[31,32] string[32,42|33,41] right-square-bracket[42,43] left-square-bracket[43,44] ident[44,48] delim[48,49] string[49,52|50,51] right-square-bracket[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[53,64]
    prelude[0]: SimpleBlock[0,14] value="["
      value[0]: Ident[1,5] value="name"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,13] value="james" value[7,12]
    prelude[1]: SimpleBlock[14,25] value="["
      value[0]: Ident[15,19] value="name"
      value[1]: Delim[19,20] value="="
      value[2]: String[20,24] value="ed" value[21,23]
    prelude[2]: Comma[25,26] value=","
    prelude[3]: SimpleBlock[26,43] value="["
      value[0]: Ident[27,31] value="name"
      value[1]: Delim[31,32] value="="
      value[2]: String[32,42] value="snakeman" value[33,41]
    prelude[4]: SimpleBlock[43,53] value="["
      value[0]: Ident[44,48] value="name"
      value[1]: Delim[48,49] value="="
      value[2]: String[49,52] value="a" value[50,51]
    declarations: Declaration[54,63] name="color" name[54,59] value[60,63]
      value: Ident[60,63] value="red"
```

## prints {"mode":"beautify"}: code

```
[name="james"][name="ed"],
[name="snakeman"][name="a"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[name=james][name=ed],[name=snakeman][name=a]{color:red}
```

## prints {"mode":"copy"}: code

```
[name="james"][name="ed"],[name="snakeman"][name="a"]{color:red}
```
