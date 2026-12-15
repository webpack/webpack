## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,14] right-parenthesis[14,15] whitespace[15,16] ident[16,19] comment[19,23|21,21|19,21]/* left-parenthesis[23,24] ident[24,31] colon[31,32] ident[32,36] right-parenthesis[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[38,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,38] value="("
      value[0]: SimpleBlock[8,15] value="("
        value: Ident[9,14] value="hover"
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,19] value="and"
      value[3]: SimpleBlock[23,37] value="("
        value[0]: Ident[24,31] value="pointer"
        value[1]: Colon[31,32] value=":"
        value[2]: Ident[32,36] value="fine"
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@media ((hover) and/**/(pointer:fine)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media ((hover) and/**/(pointer:fine)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media ((hover) and/**/(pointer:fine)){a{color:red}}
```
