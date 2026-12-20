## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] whitespace[17,18] left-parenthesis[18,19] dimension[19,24|19,22|22,24]integer delim[24,25] delim[25,26] ident[26,31] delim[31,32] delim[32,33] dimension[33,38|33,36|36,38]integer right-parenthesis[38,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[39,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,17] value="or"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,39] value="("
      value[0]: Dimension[19,24] name="px" value=480 integer name[22,24] value[19,22]
      value[1]: Delim[24,25] value="<"
      value[2]: Delim[25,26] value="="
      value[3]: Ident[26,31] value="width"
      value[4]: Delim[31,32] value="<"
      value[5]: Delim[32,33] value="="
      value[6]: Dimension[33,38] name="px" value=768 integer name[36,38] value[33,36]
    rules: QualifiedRule[40,52] block[41,52]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (color) or (480px<=width<=768px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (color) or (480px<=width<=768px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (color) or ((min-width:480px) and (max-width:768px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (color) or (480px<=width<=768px){a{color:red}}
```
