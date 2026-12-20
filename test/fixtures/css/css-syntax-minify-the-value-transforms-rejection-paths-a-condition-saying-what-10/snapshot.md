## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] comma[12,13] ident[13,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-parenthesis[21,22] ident[22,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[28,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Comma[12,13] value=","
    prelude[3]: Ident[13,16] value="all"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: Ident[17,20] value="and"
    prelude[6]: Whitespace[20,21] value=" "
    prelude[7]: SimpleBlock[21,28] value="("
      value: Ident[22,27] value="color"
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@media print, all and (color) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media print,(color){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media print,all and (color){a{color:red}}
```
