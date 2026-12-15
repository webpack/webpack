## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="list-style-type" name[4,19] value[21,32]
      value: Ident[21,32] value="-moz-hangul"
```

## prints {"mode":"beautify"}: code

```
a {
  list-style-type: -moz-hangul;
}

```

## prints {"mode":"minify"}: code

```
a{list-style-type:-moz-hangul}
```

## prints {"mode":"copy"}: code

```
a { list-style-type: -moz-hangul; }
```
