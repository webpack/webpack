## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,9|3,8] ident[9,14] colon[14,15] colon[15,16] ident[16,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,27] name="where" name[3,8]
      value[0]: Ident[9,14] value="input"
      value[1]: Colon[14,15] value=":"
      value[2]: Colon[15,16] value=":"
      value[3]: Ident[16,26] value="-ms-expand"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:where(input::-ms-expand) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:where(input::-ms-expand){color:red}
```

## prints {"mode":"copy"}: code

```
.a:where(input::-ms-expand){color:red}
```
