## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] delim[10,11] ident[11,12] comma[12,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,14] name="-moz-any" name[1,9]
      value[0]: Delim[10,11] value="."
      value[1]: Ident[11,12] value="a"
      value[2]: Comma[12,13] value=","
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
:-moz-any(.a,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-moz-any(.a,){color:red}
```

## prints {"mode":"copy"}: code

```
:-moz-any(.a,){color:red}
```
