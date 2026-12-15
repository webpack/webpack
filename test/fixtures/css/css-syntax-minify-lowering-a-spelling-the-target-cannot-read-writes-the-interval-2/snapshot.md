## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,17] comment[17,21|19,19|17,19]/* left-parenthesis[21,22] dimension[22,25|22,23|23,25]integer delim[25,26] delim[26,27] ident[27,32] delim[32,33] delim[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[38,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="color"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,17] value="or"
    prelude[4]: SimpleBlock[21,38] value="("
      value[0]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
      value[1]: Delim[25,26] value="<"
      value[2]: Delim[26,27] value="="
      value[3]: Ident[27,32] value="width"
      value[4]: Delim[32,33] value="<"
      value[5]: Delim[33,34] value="="
      value[6]: Dimension[34,37] name="px" value=2 integer name[35,37] value[34,35]
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (color) or/**/(1px<=width<=2px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (color) or/**/(1px<=width<=2px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media (color) or/**/((min-width:1px) and (max-width:2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (color) or/**/(1px<=width<=2px){a{color:red}}
```
