## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="font-face" name[1,10] block[11,36]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,33] name="font-family" name[13,24] value[26,33]
      value: Ident[26,33] value="Gentium"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: Gentium;
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:Gentium}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: Gentium; }
```
