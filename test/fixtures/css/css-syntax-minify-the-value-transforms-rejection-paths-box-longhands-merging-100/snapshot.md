## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] left-square-bracket[6,7] ident[7,11] delim[11,12] string[12,23|13,22] right-square-bracket[23,24] right-parenthesis[24,25] colon[25,26] colon[26,27] ident[27,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[37,48]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,25] name="is" name[3,5]
      value: SimpleBlock[6,24] value="["
        value[0]: Ident[7,11] value="href"
        value[1]: Delim[11,12] value="="
        value[2]: String[12,23] value="),::-ms-x" value[13,22]
    prelude[4]: Colon[25,26] value=":"
    prelude[5]: Colon[26,27] value=":"
    prelude[6]: Ident[27,37] value="-ms-expand"
    declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
      value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is([href="),::-ms-x"])::-ms-expand {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:is([href="),::-ms-x"])::-ms-expand{color:red}
```

## prints {"mode":"copy"}: code

```
.a:is([href="),::-ms-x"])::-ms-expand{color:red}
```
