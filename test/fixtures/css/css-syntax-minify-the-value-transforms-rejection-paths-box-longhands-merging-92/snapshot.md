## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] left-square-bracket[6,7] ident[7,11] delim[11,12] string[12,23|13,22] right-square-bracket[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,25] name="is" name[3,5]
      value: SimpleBlock[6,24] value="["
        value[0]: Ident[7,11] value="href"
        value[1]: Delim[11,12] value="="
        value[2]: String[12,23] value="),::-ms-x" value[13,22]
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is([href="),::-ms-x"]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a:is([href="),::-ms-x"]){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a:is([href="),::-ms-x"]){color:red}
```

## prints {"mode":"copy"}: code

```
.a:is([href="),::-ms-x"]){color:red}
```
