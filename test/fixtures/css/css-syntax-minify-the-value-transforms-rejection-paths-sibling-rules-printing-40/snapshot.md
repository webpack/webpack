## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] ident[22,23] colon[23,24] ident[24,37] left-curly-bracket[37,38] ident[38,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,22] block[15,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,15] value="focus-visible"
    declarations: Declaration[16,21] name="top" name[16,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[1]: QualifiedRule[22,44] block[37,44]
    prelude[0]: Ident[22,23] value="b"
    prelude[1]: Colon[23,24] value=":"
    prelude[2]: Ident[24,37] value="focus-visible"
    declarations: Declaration[38,43] name="top" name[38,41] value[42,43]
      value: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
a:focus-visible {
  top: 0;
}
b:focus-visible {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:focus-visible,b:focus-visible{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","safari 15.3"]}}: code

```
a:focus-visible{top:0}b:focus-visible{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 85"]}}: code

```
a:focus-visible{top:0}b:focus-visible{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","safari 15.4"]}}: code

```
a:focus-visible,b:focus-visible{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 86"]}}: code

```
a:focus-visible,b:focus-visible{top:0}
```

## prints {"mode":"copy"}: code

```
a:focus-visible{top:0}b:focus-visible{top:0}
```
