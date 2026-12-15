## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,26] colon[26,27] number[27,28]integer semicolon[28,29] ident[29,33] colon[33,34] number[34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,9] block[2,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
  rules[1]: QualifiedRule[9,36] block[11,36]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,11] value="a"
    declarations[0]: Declaration[12,19] name="right" name[12,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
    declarations[1]: Declaration[20,28] name="bottom" name[20,26] value[27,28]
      value: Number[27,28] value=0 integer value[27,28]
    declarations[2]: Declaration[29,35] name="left" name[29,33] value[34,35]
      value: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 0;
}
.a {
  right: 0;
  bottom: 0;
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{inset:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
.a{top:0;right:0;bottom:0;left:0}
```

## prints {"mode":"minify","transforms":{"mergeLonghands":false}}: code

```
.a{top:0;right:0;bottom:0;left:0}
```

## prints {"mode":"copy"}: code

```
.a{top:0}.a{right:0;bottom:0;left:0}
```
