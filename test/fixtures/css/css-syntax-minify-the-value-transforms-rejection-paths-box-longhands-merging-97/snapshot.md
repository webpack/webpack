## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] delim[6,7] ident[7,8] right-parenthesis[8,9] colon[9,10] colon[10,11] ident[11,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,9] name="is" name[3,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="b"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Colon[10,11] value=":"
    prelude[6]: Ident[11,21] value="-ms-expand"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is(.b)::-ms-expand {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a.b::-ms-expand{color:red}
```

## prints {"mode":"copy"}: code

```
.a:is(.b)::-ms-expand{color:red}
```
