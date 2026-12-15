## tokenizes: tokens

```
at-keyword[0,4|1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] at-keyword[7,13|8,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,25] colon[25,26] whitespace[26,27] ident[27,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="foo" name[1,4] block[5,35]
    prelude: Whitespace[4,5] value=" "
    rules: AtRule[7,33] name="media" name[8,13] block[18,33]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: Ident[14,17] value="all"
      prelude[2]: Whitespace[17,18] value=" "
      declarations: Declaration[20,30] name="color" name[20,25] value[27,30]
        value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
@foo {
  @media all {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@foo{@media all{color:red}}
```

## prints {"mode":"copy"}: code

```
@foo { @media all { color: red; } }
```
