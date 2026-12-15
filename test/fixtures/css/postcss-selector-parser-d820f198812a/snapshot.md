## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] delim[6,7] ident[7,11] right-square-bracket[11,12] comma[12,13] left-square-bracket[13,14] ident[14,18] delim[18,19] delim[19,20] ident[20,24] right-square-bracket[24,25] comma[25,26] left-square-bracket[26,27] ident[27,31] delim[31,32] delim[32,33] ident[33,37] right-square-bracket[37,38] comma[38,39] left-square-bracket[39,40] ident[40,44] delim[44,45] delim[45,46] ident[46,50] right-square-bracket[50,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[51,62]
    prelude[0]: SimpleBlock[0,12] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="*"
      value[2]: Delim[6,7] value="="
      value[3]: Ident[7,11] value="test"
    prelude[1]: Comma[12,13] value=","
    prelude[2]: SimpleBlock[13,25] value="["
      value[0]: Ident[14,18] value="href"
      value[1]: Delim[18,19] value="^"
      value[2]: Delim[19,20] value="="
      value[3]: Ident[20,24] value="test"
    prelude[3]: Comma[25,26] value=","
    prelude[4]: SimpleBlock[26,38] value="["
      value[0]: Ident[27,31] value="href"
      value[1]: Delim[31,32] value="$"
      value[2]: Delim[32,33] value="="
      value[3]: Ident[33,37] value="test"
    prelude[5]: Comma[38,39] value=","
    prelude[6]: SimpleBlock[39,51] value="["
      value[0]: Ident[40,44] value="href"
      value[1]: Delim[44,45] value="|"
      value[2]: Delim[45,46] value="="
      value[3]: Ident[46,50] value="test"
    declarations: Declaration[52,61] name="color" name[52,57] value[58,61]
      value: Ident[58,61] value="red"
```

## prints {"mode":"beautify"}: code

```
[href*="test"],
[href^="test"],
[href$="test"],
[href|="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href$=test],[href*=test],[href^=test],[href|=test]{color:red}
```

## prints {"mode":"copy"}: code

```
[href*=test],[href^=test],[href$=test],[href|=test]{color:red}
```
