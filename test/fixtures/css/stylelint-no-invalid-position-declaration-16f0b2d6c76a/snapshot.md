## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="apply" name[1,6] block[13,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="--foo"
    prelude[2]: Whitespace[12,13] value=" "
    declarations: Declaration[15,25] name="color" name[15,20] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
@apply --foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@apply --foo{color:red}
```

## prints {"mode":"copy"}: code

```
@apply --foo { color: red; }
```
