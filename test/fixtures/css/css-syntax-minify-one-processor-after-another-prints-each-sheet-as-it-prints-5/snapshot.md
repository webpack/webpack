## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] ident[33,34] colon[34,35] colon[35,36] ident[36,47] left-curly-bracket[47,48] ident[48,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,33] block[28,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,28] value="-webkit-input-placeholder"
    declarations: Declaration[29,32] name="x" name[29,30] value[31,32]
      value: Number[31,32] value=1 integer value[31,32]
  rules[1]: QualifiedRule[33,52] block[47,52]
    prelude[0]: Ident[33,34] value="a"
    prelude[1]: Colon[34,35] value=":"
    prelude[2]: Colon[35,36] value=":"
    prelude[3]: Ident[36,47] value="placeholder"
    declarations: Declaration[48,51] name="x" name[48,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a::-webkit-input-placeholder {
  x: 1;
}
a::placeholder {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a::-webkit-input-placeholder{x:1}a::placeholder{x:1}
```

## prints {"environment":{"browsers":["chrome 130"]},"mode":"minify"}: code

```
a::placeholder{x:1}
```

## prints {"mode":"copy"}: code

```
a::-webkit-input-placeholder{x:1}a::placeholder{x:1}
```
