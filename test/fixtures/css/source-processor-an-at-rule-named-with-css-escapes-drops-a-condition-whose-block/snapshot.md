## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,25|14,25] whitespace[25,26] left-parenthesis[26,27] ident[27,32] colon[32,33] ident[33,36] right-parenthesis[36,37] left-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,39] name="supports" name[14,25] block[37,39]
    prelude[0]: Whitespace[25,26] value=" "
    prelude[1]: SimpleBlock[26,37] value="("
      value[0]: Ident[27,32] value="color"
      value[1]: Colon[32,33] value=":"
      value[2]: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@\73 upports (color: red) {
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
.a{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@\73 upports (color:red){}
```
