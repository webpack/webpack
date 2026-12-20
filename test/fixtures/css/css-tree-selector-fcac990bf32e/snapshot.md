## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] delim[13,14] delim[14,15] ident[15,16] comma[16,17] delim[17,18] delim[18,19] ident[19,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,21] name="-webkit-any" name[1,12]
      value[0]: Delim[13,14] value=">"
      value[1]: Delim[14,15] value="."
      value[2]: Ident[15,16] value="a"
      value[3]: Comma[16,17] value=","
      value[4]: Delim[17,18] value="+"
      value[5]: Delim[18,19] value="."
      value[6]: Ident[19,20] value="b"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(>.a,+.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(>.a,+.b){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(>.a,+.b){color:red}
```
