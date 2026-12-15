## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,10] colon[10,11] ident[11,22] semicolon[22,23] ident[23,30] colon[30,31] ident[31,42] semicolon[42,43] ident[43,59] colon[59,60] ident[60,66] semicolon[66,67] ident[67,82] colon[82,83] ident[83,89] right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[2,90]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,22] name="display" name[3,10] value[11,22]
      value: Ident[11,22] value="-webkit-box"
    declarations[1]: Declaration[23,42] name="display" name[23,30] value[31,42]
      value: Ident[31,42] value="inline-flex"
    declarations[2]: Declaration[43,66] name="-webkit-box-pack" name[43,59] value[60,66]
      value: Ident[60,66] value="center"
    declarations[3]: Declaration[67,89] name="justify-content" name[67,82] value[83,89]
      value: Ident[83,89] value="center"
```

## prints {"mode":"beautify"}: code

```
.a {
  display: -webkit-box;
  display: inline-flex;
  -webkit-box-pack: center;
  justify-content: center;
}

```

## prints {"mode":"minify"}: code

```
.a{-webkit-box-pack:center;justify-content:center;display:-webkit-box;display:inline-flex}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.a{justify-content:center;display:inline-flex}
```

## prints {"mode":"copy"}: code

```
.a{display:-webkit-box;display:inline-flex;-webkit-box-pack:center;justify-content:center}
```
