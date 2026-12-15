## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] number[31,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="border-start-start-radius" name[4,29] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  border-start-start-radius: 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-start-start-radius:0}
```

## prints {"mode":"copy"}: code

```
a { border-start-start-radius: 0; }
```
