## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,25] colon[25,26] whitespace[26,27] ident[27,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[5,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,33] name="-webkit-align-self" name[7,25] value[27,33]
      value: Ident[27,33] value="center"
```

## prints {"mode":"beautify"}: code

```
.foo {
  -webkit-align-self: center;
}

```

## prints {"mode":"minify"}: code

```
.foo{-webkit-align-self:center}
```

## prints {"mode":"copy"}: code

```
.foo { -webkit-align-self: center; }
```
