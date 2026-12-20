## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,34|18,33] comma[34,35] whitespace[35,36] string[36,49|37,48] semicolon[49,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="font-family" name[4,15] value[17,49]
      value[0]: String[17,34] value="-webkit-control" value[18,33]
      value[1]: Comma[34,35] value=","
      value[2]: Whitespace[35,36] value=" "
      value[3]: String[36,49] value="-moz-button" value[37,48]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "-webkit-control", "-moz-button";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:-webkit-control,-moz-button}
```

## prints {"mode":"copy"}: code

```
a { font-family: '-webkit-control', '-moz-button'; }
```
