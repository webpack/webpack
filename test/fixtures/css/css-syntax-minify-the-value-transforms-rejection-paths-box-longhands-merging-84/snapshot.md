## tokenizes: tokens

```
delim[0,1] ident[1,2] colon[2,3] function[3,6|3,5] left-square-bracket[6,7] ident[7,11] delim[11,12] string[12,20|13,19] right-square-bracket[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Function[3,22] name="is" name[3,5]
      value: SimpleBlock[6,21] value="["
        value[0]: Ident[7,11] value="href"
        value[1]: Delim[11,12] value="="
        value[2]: String[12,20] value="a'\")b" value[13,19]
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
.a:is([href="a'\")b"]) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a[href="a'\")b"]{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
.a[href="a'\")b"]{color:red}
```

## prints {"mode":"copy"}: code

```
.a:is([href="a'\")b"]){color:red}
```
