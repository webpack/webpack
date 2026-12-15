## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] right-curly-bracket[24,25] at-keyword[25,34|26,34] whitespace[34,35] left-curly-bracket[35,36] delim[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: AtRule[0,25] name="layer" name[1,9] block[10,25]
    prelude: Whitespace[9,10] value=" "
    rules: QualifiedRule[11,24] block[13,24]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="a"
      declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
        value: Ident[20,23] value="red"
  rules[1]: AtRule[25,51] name="layer" name[26,34] block[35,51]
    prelude: Whitespace[34,35] value=" "
    rules: QualifiedRule[36,50] block[38,50]
      prelude[0]: Delim[36,37] value="."
      prelude[1]: Ident[37,38] value="a"
      declarations: Declaration[39,49] name="color" name[39,44] value[45,49]
        value: Ident[45,49] value="blue"
```

## prints {"mode":"beautify"}: code

```
@\6c ayer {
  .a {
    color: red;
  }
}
@\6c ayer {
  .a {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{.a{color:red}}@layer{.a{color:blue}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@\6c ayer{.a{color:red}}@\6c ayer{.a{color:blue}}
```

## prints {"mode":"copy"}: code

```
@\6c ayer {.a{color:red}}@\6c ayer {.a{color:blue}}
```
