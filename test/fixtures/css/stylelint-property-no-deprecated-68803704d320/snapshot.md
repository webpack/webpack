## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="-webkit-user-modify" name[4,23] value[25,34]
      value: Ident[25,34] value="read-only"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-user-modify: read-only;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-user-modify:read-only}
```

## prints {"mode":"copy"}: code

```
a { -webkit-user-modify: read-only; }
```
