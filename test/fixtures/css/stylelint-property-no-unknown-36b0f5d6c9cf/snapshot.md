## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,22] colon[22,23] whitespace[23,24] ident[24,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[5,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,30] name="-moz-align-self" name[7,22] value[24,30]
      value: Ident[24,30] value="center"
```

## prints {"mode":"beautify"}: code

```
.foo {
  -moz-align-self: center;
}

```

## prints {"mode":"minify"}: code

```
.foo{-moz-align-self:center}
```

## prints {"mode":"copy"}: code

```
.foo { -moz-align-self: center; }
```
