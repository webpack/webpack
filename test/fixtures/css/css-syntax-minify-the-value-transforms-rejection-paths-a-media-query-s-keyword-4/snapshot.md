## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] right-parenthesis[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] comment[19,23|21,21|19,21]/* whitespace[23,24] left-parenthesis[24,25] ident[25,32] colon[32,33] ident[33,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[38,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value: Ident[8,13] value="hover"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: Ident[15,18] value="and"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Whitespace[23,24] value=" "
    prelude[6]: SimpleBlock[24,38] value="("
      value[0]: Ident[25,32] value="pointer"
      value[1]: Colon[32,33] value=":"
      value[2]: Ident[33,37] value="fine"
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (hover) and /**/ (pointer: fine) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (hover) and (pointer:fine){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (hover) and /**/ (pointer:fine){a{color:red}}
```
