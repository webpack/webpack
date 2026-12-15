## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="-WEBKIT-Box-Shadow" name[2,20] value[21,24]
      value[0]: Number[21,22] value=0 integer value[21,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-box-shadow: 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-box-shadow:0 0}
```

## prints {"mode":"copy"}: code

```
a{-WEBKIT-Box-Shadow:0 0}
```
