## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,30] colon[30,31] whitespace[31,32] ident[32,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[5,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,36] name="-moz-overflow-scrolling" name[7,30] value[32,36]
      value: Ident[32,36] value="auto"
```

## prints {"mode":"beautify"}: code

```
.foo {
  -moz-overflow-scrolling: auto;
}

```

## prints {"mode":"minify"}: code

```
.foo{-moz-overflow-scrolling:auto}
```

## prints {"mode":"copy"}: code

```
.foo { -moz-overflow-scrolling: auto; }
```
