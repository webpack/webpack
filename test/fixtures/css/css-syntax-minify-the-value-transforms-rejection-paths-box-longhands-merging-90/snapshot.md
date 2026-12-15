## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] comma[9,10] colon[10,11] ident[11,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[33,44]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,33] name="where" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="a"
      value[2]: Comma[9,10] value=","
      value[3]: Colon[10,11] value=":"
      value[4]: Ident[11,32] value="-ms-input-placeholder"
    declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
      value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(.a, :-ms-input-placeholder) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(.a,:-ms-input-placeholder){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
:where(.a,:-ms-input-placeholder){color:red}
```

## prints {"mode":"copy"}: code

```
:where(.a,:-ms-input-placeholder){color:red}
```
