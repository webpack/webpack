## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,32] name="apply" name[5,10] block[17,32]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,16] value="--foo"
      prelude[2]: Whitespace[16,17] value=" "
      declarations: Declaration[19,29] name="color" name[19,24] value[26,29]
        value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @apply --foo {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{@apply --foo{color:red}}
```

## prints {"mode":"copy"}: code

```
a { @apply --foo { color: red; } }
```
