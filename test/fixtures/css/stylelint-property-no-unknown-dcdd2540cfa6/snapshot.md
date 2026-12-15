## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] ident[19,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[5,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,25] name="align-self" name[7,17] value[19,25]
      value: Ident[19,25] value="center"
```

## prints {"mode":"beautify"}: code

```
.foo {
  align-self: center;
}

```

## prints {"mode":"minify"}: code

```
.foo{align-self:center}
```

## prints {"mode":"copy"}: code

```
.foo { align-self: center; }
```
