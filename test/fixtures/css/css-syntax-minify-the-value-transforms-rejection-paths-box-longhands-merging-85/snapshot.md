## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] left-square-bracket[6,7] ident[7,11] delim[11,12] string[12,20|13,19] right-square-bracket[20,21] right-parenthesis[21,22] colon[22,23] colon[23,24] ident[24,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[34,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,22] name="is" name[3,5]
      value: SimpleBlock[6,21] value="["
        value[0]: Ident[7,11] value="href"
        value[1]: Delim[11,12] value="="
        value[2]: String[12,20] value="a'\")b" value[13,19]
    prelude[4]: Colon[22,23] value=":"
    prelude[5]: Colon[23,24] value=":"
    prelude[6]: Ident[24,34] value="-ms-expand"
    declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
      value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is([href="a'\")b"])::-ms-expand {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a[href="a'\")b"]::-ms-expand{color:red}
```

## prints {"mode":"copy"}: code

```
.a:is([href="a'\")b"])::-ms-expand{color:red}
```
