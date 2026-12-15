## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,26] colon[26,27] whitespace[27,28] ident[28,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[5,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,36] name="-webkit-user-select" name[7,26] value[28,36]
      value: Ident[28,36] value="-moz-all"
```

## prints {"mode":"beautify"}: code

```
.foo {
  -webkit-user-select: -moz-all;
}

```

## prints {"mode":"minify"}: code

```
.foo{-webkit-user-select:-moz-all}
```

## prints {"mode":"copy"}: code

```
.foo { -webkit-user-select: -moz-all; }
```
