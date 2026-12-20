## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,37] colon[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--qux"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,47] block[21,47]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,44] name="container-name" name[23,37] value[39,44]
      value: Ident[39,44] value="--qux"
```

## prints {"mode":"beautify"}: code

```
@property --qux {
}
a {
  container-name: --qux;
}

```

## prints {"mode":"minify"}: code

```
@property --qux{}a{container-name:--qux}
```

## prints {"mode":"copy"}: code

```
@property --qux {} a { container-name: --qux; }
```
