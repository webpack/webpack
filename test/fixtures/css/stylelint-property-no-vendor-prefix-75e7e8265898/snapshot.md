## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] ident[26,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="-moz-background-size" name[4,24] value[26,31]
      value: Ident[26,31] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-background-size: cover;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-background-size:cover}
```

## prints {"mode":"copy"}: code

```
a { -moz-background-size: cover; }
```
