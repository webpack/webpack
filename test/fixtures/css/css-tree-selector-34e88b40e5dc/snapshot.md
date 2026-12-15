## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] delim[13,14] ident[14,15] comma[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="-webkit-any" name[1,12]
      value[0]: Delim[13,14] value="."
      value[1]: Ident[14,15] value="a"
      value[2]: Comma[15,16] value=","
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(.a,) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(.a,){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(.a,){color:red}
```
