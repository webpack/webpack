## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,33] colon[33,34] whitespace[34,35] ident[35,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[5,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,39] name="-webkit-overflow-scrolling" name[7,33] value[35,39]
      value: Ident[35,39] value="auto"
```

## prints {"mode":"beautify"}: code

```
.foo {
  -webkit-overflow-scrolling: auto;
}

```

## prints {"mode":"minify"}: code

```
.foo{-webkit-overflow-scrolling:auto}
```

## prints {"mode":"copy"}: code

```
.foo { -webkit-overflow-scrolling: auto; }
```
