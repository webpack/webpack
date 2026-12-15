## tokenizes: tokens

```
delim[0,1] ident[1,2] comma[2,3] ident[3,8] colon[8,9] colon[9,10] ident[10,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Comma[2,3] value=","
    prelude[3]: Ident[3,8] value="input"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Ident[10,20] value="-ms-expand"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
.a,
input::-ms-expand {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a,input::-ms-expand{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a,input::-ms-expand{color:red}
```

## prints {"mode":"copy"}: code

```
.a,input::-ms-expand{color:red}
```
