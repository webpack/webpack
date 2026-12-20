## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] ident[9,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="example" name[1,8] block[22,35]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: Ident[9,21] value="custom-ident"
    prelude[2]: Whitespace[21,22] value=" "
    declarations: Declaration[24,32] name="foo" name[24,27] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
@example custom-ident {
  foo: red;
}

```

## prints {"mode":"minify"}: code

```
@example custom-ident{foo:red}
```

## prints {"mode":"copy"}: code

```
@example custom-ident { foo: red; }
```
