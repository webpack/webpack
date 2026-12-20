## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,22] whitespace[22,23] ident[23,30] whitespace[30,31] delim[31,32] whitespace[32,33] ident[33,37] whitespace[37,38] ident[38,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="container" name[4,13] value[15,50]
      value[0]: Ident[15,22] value="foo-bar"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,30] value="foo-baz"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Delim[31,32] value="/"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,37] value="size"
      value[7]: Whitespace[37,38] value=" "
      value[8]: Ident[38,50] value="scroll-state"
```

## prints {"mode":"beautify"}: code

```
a {
  container: foo-bar foo-baz / size scroll-state;
}

```

## prints {"mode":"minify"}: code

```
a{container:foo-bar foo-baz/size scroll-state}
```

## prints {"mode":"copy"}: code

```
a { container: foo-bar foo-baz / size scroll-state }
```
