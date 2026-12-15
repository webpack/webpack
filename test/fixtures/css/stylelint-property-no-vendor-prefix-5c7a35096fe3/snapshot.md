## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] number[16,17]integer semicolon[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,17] name="-o-columns" name[4,14] value[16,17]
      value: Number[16,17] value=2 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  -o-columns: 2;
}

```

## prints {"mode":"minify"}: code

```
a{-o-columns:2}
```

## prints {"mode":"copy"}: code

```
a { -o-columns: 2; }
```
