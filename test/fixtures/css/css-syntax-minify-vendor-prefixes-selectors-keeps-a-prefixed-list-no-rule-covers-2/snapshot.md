## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] colon[3,4] ident[4,20] comma[20,21] delim[21,22] ident[22,23] colon[23,24] colon[24,25] ident[25,41] left-curly-bracket[41,42] ident[42,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[41,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Ident[4,20] value="-moz-placeholder"
    prelude[5]: Comma[20,21] value=","
    prelude[6]: Delim[21,22] value="."
    prelude[7]: Ident[22,23] value="b"
    prelude[8]: Colon[23,24] value=":"
    prelude[9]: Colon[24,25] value=":"
    prelude[10]: Ident[25,41] value="-moz-placeholder"
    declarations: Declaration[42,51] name="opacity" name[42,49] value[50,51]
      value: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.a::-moz-placeholder,
.b::-moz-placeholder {
  opacity: 1;
}

```

## prints {"mode":"minify"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 120"]}}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}
```

## prints {"mode":"copy"}: code

```
.a::-moz-placeholder,.b::-moz-placeholder{opacity:1}
```
