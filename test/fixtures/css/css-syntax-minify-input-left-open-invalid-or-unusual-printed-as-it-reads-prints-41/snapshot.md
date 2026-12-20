## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] hash[38,42|39,42]# semicolon[42,43] ident[43,49] colon[49,50] dimension[50,53|50,51|51,53]integer right-curly-bracket[53,54] at-keyword[54,64|55,64] whitespace[64,65] ident[65,66] left-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,30] block[18,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,18] value="-webkit-autofill"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
  rules[1]: QualifiedRule[30,54] block[31,54]
    prelude: Ident[30,31] value="a"
    declarations[0]: Declaration[32,42] name="color" name[32,37] value[38,42]
      value: Hash[38,42] value="fff" id name[39,42]
    declarations[1]: Declaration[43,53] name="margin" name[43,49] value[50,53]
      value: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
  rules[2]: AtRule[54,68] name="keyframes" name[55,64] block[66,68]
    prelude[0]: Whitespace[64,65] value=" "
    prelude[1]: Ident[65,66] value="k"
```

## prints {"mode":"beautify"}: code

```
a:-webkit-autofill {
  color: blue;
}
a {
  color: #fff;
  margin: 1px;
}
@keyframes k {
}

```

## prints {"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1px}@keyframes k{}
```

## prints {"environment":{"browsers":["chrome 130"]},"rewriteCustomProperties":true,"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1px}@keyframes k{}
```

## prints {"mode":"copy"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1px}@keyframes k{}
```
