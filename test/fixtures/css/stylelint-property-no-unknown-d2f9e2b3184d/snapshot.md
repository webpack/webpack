## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,9] ident[9,13] colon[13,14] whitespace[14,15] ident[15,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[5,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[9,19] name="colr" name[9,13] value[15,19]
      value: Ident[15,19] value="blue"
```

## prints {"mode":"beautify"}: code

```
.foo {
  colr: blue;
}

```

## prints {"mode":"minify"}: code

```
.foo{colr:blue}
```

## prints {"mode":"copy"}: code

```
.foo {
  colr: blue;
}
```
