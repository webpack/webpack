## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] delim[6,7] ident[7,10] right-parenthesis[10,11] colon[11,12] colon[12,13] ident[13,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,11] name="is" name[3,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,10] value="b)"
    prelude[4]: Colon[11,12] value=":"
    prelude[5]: Colon[12,13] value=":"
    prelude[6]: Ident[13,23] value="-ms-expand"
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is(.b\))::-ms-expand {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a.b\)::-ms-expand{color:red}
```

## prints {"mode":"copy"}: code

```
.a:is(.b\))::-ms-expand{color:red}
```
