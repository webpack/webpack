## tokenizes: tokens

```
ident[0,3] left-curly-bracket[3,4] left-square-bracket[4,5] ident[5,6] right-square-bracket[6,7] delim[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] colon[22,23] function[23,27|23,26] delim[27,28] ident[28,29] right-parenthesis[29,30] delim[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] delim[46,47] left-square-bracket[47,48] ident[48,49] right-square-bracket[49,50] delim[50,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude: Ident[0,3] value="div"
    rules: QualifiedRule[4,19] block[8,19]
      prelude[0]: SimpleBlock[4,7] value="["
        value: Ident[5,6] value="x"
      prelude[1]: Delim[7,8] value="&"
      declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
        value: Ident[15,18] value="red"
  rules[1]: QualifiedRule[20,43] block[21,43]
    prelude: Ident[20,21] value="p"
    rules: QualifiedRule[22,42] block[31,42]
      prelude[0]: Colon[22,23] value=":"
      prelude[1]: Function[23,30] name="not" name[23,26]
        value[0]: Delim[27,28] value="."
        value[1]: Ident[28,29] value="a"
      prelude[2]: Delim[30,31] value="&"
      declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
  rules[2]: QualifiedRule[43,63] block[44,63]
    prelude: Ident[43,44] value="a"
    rules: QualifiedRule[45,62] block[51,62]
      prelude[0]: Ident[45,46] value="b"
      prelude[1]: Delim[46,47] value=">"
      prelude[2]: SimpleBlock[47,50] value="["
        value: Ident[48,49] value="y"
      prelude[3]: Delim[50,51] value="&"
      declarations: Declaration[52,61] name="color" name[52,57] value[58,61]
        value: Ident[58,61] value="red"
```

## prints {"mode":"beautify"}: code

```
div {
  [x]& {
    color: red;
  }
}
p {
  :not(.a)& {
    color: red;
  }
}
a {
  b > [y]& {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
div{[x]&{color:red}}p{:not(.a)&{color:red}}a{b>[y]&{color:red}}
```

## prints {"mode":"copy"}: code

```
div{[x]&{color:red}}p{:not(.a)&{color:red}}a{b>[y]&{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
[x]:is(div){color:red}:not(.a):is(p){color:red}b>[y]:is(a){color:red}
```
