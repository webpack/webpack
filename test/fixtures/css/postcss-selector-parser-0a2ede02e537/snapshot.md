## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,8] comma[8,9] whitespace[9,10] ident[10,11] colon[11,12] ident[12,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,8] value="before"
    prelude[3]: Comma[8,9] value=","
    prelude[4]: Whitespace[9,10] value=" "
    prelude[5]: Ident[10,11] value="a"
    prelude[6]: Colon[11,12] value=":"
    prelude[7]: Ident[12,17] value="after"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
a:before,
a:after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:after,a:before{color:red}
```

## prints {"mode":"copy"}: code

```
a:before, a:after{color:red}
```
