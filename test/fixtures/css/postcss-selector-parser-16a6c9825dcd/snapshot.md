## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] ident[4,6] comma[6,7] whitespace[7,8] ident[8,10] comma[10,11] whitespace[11,12] ident[12,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Ident[4,6] value="h2"
    prelude[4]: Comma[6,7] value=","
    prelude[5]: Whitespace[7,8] value=" "
    prelude[6]: Ident[8,10] value="c1"
    prelude[7]: Comma[10,11] value=","
    prelude[8]: Whitespace[11,12] value=" "
    prelude[9]: Ident[12,14] value="c2"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
h1,
h2,
c1,
c2 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
c1,c2,h1,h2{color:red}
```

## prints {"mode":"copy"}: code

```
h1, h2, c1, c2{color:red}
```
