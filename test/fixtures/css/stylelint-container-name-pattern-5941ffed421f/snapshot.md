## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,22] whitespace[22,23] ident[23,30] whitespace[30,31] delim[31,32] whitespace[32,33] ident[33,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,45] name="container" name[4,13] value[15,44]
      value[0]: Ident[15,22] value="foo-bar"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,30] value="foo-baz"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Delim[31,32] value="/"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,44] value="inline-size"
```

## prints {"mode":"beautify"}: code

```
a {
  container: foo-bar foo-baz / inline-size;
}

```

## prints {"mode":"minify"}: code

```
a{container:foo-bar foo-baz/inline-size}
```

## prints {"mode":"copy"}: code

```
a { container: foo-bar foo-baz / inline-size }
```
