## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] number[18,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="-moz-columns" name[4,16] value[18,19]
      value: Number[18,19] value=2 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-columns: 2;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-columns:2}
```

## prints {"mode":"copy"}: code

```
a { -moz-columns: 2; }
```
