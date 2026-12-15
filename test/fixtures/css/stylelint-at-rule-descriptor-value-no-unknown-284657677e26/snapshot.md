## tokenizes: tokens

```
at-keyword[0,14|1,14] whitespace[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] ident[21,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="counter-style" name[1,14] block[19,35]
    prelude[0]: Whitespace[14,15] value=" "
    prelude[1]: Ident[15,18] value="foo"
    prelude[2]: Whitespace[18,19] value=" "
    declarations: Declaration[21,32] name="system" name[21,27] value[29,32]
      value: Ident[29,32] value="bar"
```

## prints {"mode":"beautify"}: code

```
@counter-style foo {
  system: bar;
}

```

## prints {"mode":"minify"}: code

```
@counter-style foo{system:bar}
```

## prints {"mode":"copy"}: code

```
@counter-style foo { system: bar; }
```
