## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] dimension[9,12|9,10|10,12]integer delim[12,13] delim[13,14] ident[14,19] delim[19,20] delim[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[26,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value: SimpleBlock[8,25] value="("
        value[0]: Dimension[9,12] name="px" value=1 integer name[10,12] value[9,10]
        value[1]: Delim[12,13] value="<"
        value[2]: Delim[13,14] value="="
        value[3]: Ident[14,19] value="width"
        value[4]: Delim[19,20] value="<"
        value[5]: Delim[20,21] value="="
        value[6]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@media ((1px<=width<=2px)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media ((1px<=width<=2px)){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media ((min-width:1px) and (max-width:2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media ((1px<=width<=2px)){a{color:red}}
```
