## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] colon[6,7] function[7,10|7,9] delim[10,11] ident[11,12] comma[12,13] colon[13,14] colon[14,15] ident[15,25] right-parenthesis[25,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,27] name="is" name[3,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Function[7,26] name="is" name[7,9]
        value[0]: Delim[10,11] value="."
        value[1]: Ident[11,12] value="b"
        value[2]: Comma[12,13] value=","
        value[3]: Colon[13,14] value=":"
        value[4]: Colon[14,15] value=":"
        value[5]: Ident[15,25] value="-ms-expand"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is(:is(.b, ::-ms-expand)) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:is(:is(.b,::-ms-expand)){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a:is(:is(.b,::-ms-expand)){color:red}
```

## prints {"mode":"copy"}: code

```
.a:is(:is(.b,::-ms-expand)){color:red}
```
