## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] number[31,32]integer semicolon[32,33] whitespace[33,34] ident[34,59] colon[59,60] whitespace[60,61] number[61,62]integer semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,32] name="--another-custom-property" name[4,29] value[31,32]
      value: Number[31,32] value=1 integer value[31,32]
    declarations[1]: Declaration[34,62] name="--another-custom-property" name[34,59] value[61,62]
      value: Number[61,62] value=1 integer value[61,62]
```

## prints {"mode":"beautify"}: code

```
a {
  --another-custom-property: 1;
  --another-custom-property: 1;
}

```

## prints {"mode":"minify"}: code

```
a{--another-custom-property:1}
```

## prints {"mode":"copy"}: code

```
a { --another-custom-property: 1; --another-custom-property: 1; }
```
