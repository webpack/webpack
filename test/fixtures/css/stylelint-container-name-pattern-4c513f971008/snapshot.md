## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] ident[19,22] whitespace[22,23] delim[23,24] whitespace[24,25] ident[25,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="container" name[4,13] value[15,36]
      value[0]: Ident[15,18] value="bar"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,22] value="baz"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Delim[23,24] value="/"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Ident[25,36] value="inline-size"
```

## prints {"mode":"beautify"}: code

```
a {
  container: bar baz / inline-size;
}

```

## prints {"mode":"minify"}: code

```
a{container:bar baz/inline-size}
```

## prints {"mode":"copy"}: code

```
a { container: bar baz / inline-size; }
```
