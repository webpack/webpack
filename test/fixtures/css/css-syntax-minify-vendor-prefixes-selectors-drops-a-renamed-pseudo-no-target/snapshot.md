## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] ident[13,14] comma[14,15] ident[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] colon[28,29] function[29,32|29,31] ident[32,33] comma[33,34] ident[34,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules[0]: QualifiedRule[0,28] block[17,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="-webkit-any" name[1,12]
      value[0]: Ident[13,14] value="a"
      value[1]: Comma[14,15] value=","
      value[2]: Ident[15,16] value="b"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
  rules[1]: QualifiedRule[28,47] block[36,47]
    prelude[0]: Colon[28,29] value=":"
    prelude[1]: Function[29,36] name="is" name[29,31]
      value[0]: Ident[32,33] value="a"
      value[1]: Comma[33,34] value=","
      value[2]: Ident[34,35] value="b"
    declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(a,b) {
  color: red;
}
:is(a, b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(a,b){color:red}:is(a,b){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
:is(a,b){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(a,b){color:red}:is(a,b){color:red}
```
