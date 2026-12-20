## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] right-curly-bracket[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: AtRule[0,24] name="layer" name[1,6] block[8,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    rules: QualifiedRule[9,23] block[11,23]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="y"
      declarations: Declaration[12,22] name="color" name[12,17] value[18,22]
        value: Ident[18,22] value="blue"
  rules[1]: QualifiedRule[24,37] block[26,37]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,26] value="u"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer a {
  .y {
    color: blue;
  }
}
.u {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@layer a{.y{color:blue}}.u{color:red}
```

## prints {"mode":"copy"}: code

```
@layer a{.y{color:blue}}.u{color:red}
```
