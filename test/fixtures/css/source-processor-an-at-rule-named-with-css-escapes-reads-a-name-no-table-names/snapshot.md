## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,29|14,29] whitespace[29,30] left-parenthesis[30,31] ident[31,36] colon[36,37] ident[37,40] right-parenthesis[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,43] name="unknown-rule" name[14,29] block[41,43]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: SimpleBlock[30,41] value="("
      value[0]: Ident[31,36] value="color"
      value[1]: Colon[36,37] value=":"
      value[2]: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@\75 nknown-rule (color:red) {
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@unknown-rule (color:red){}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
.a{color:red}@\75 nknown-rule (color:red){}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@\75 nknown-rule (color:red){}
```
