## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] hash[38,42|39,42]# semicolon[42,43] ident[43,49] colon[49,50] dimension[50,52|50,51|51,52]integer end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,30] block[18,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,18] value="-webkit-autofill"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
  rules[1]: QualifiedRule[30,52] block[31,52]
    prelude: Ident[30,31] value="a"
    declarations[0]: Declaration[32,42] name="color" name[32,37] value[38,42]
      value: Hash[38,42] value="fff" id name[39,42]
    declarations[1]: Declaration[43,52] name="margin" name[43,49] value[50,52]
      value: Dimension[50,52] name="p" value=1 integer name[51,52] value[50,51]
```

## prints {"mode":"beautify"}: code

```
a:-webkit-autofill {
  color: blue;
}
a {
  color: #fff;
  margin: 1p;
}

```

## prints {"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1p}
```

## prints {"environment":{"browsers":["safari 15"]},"transforms":{"mergeRules":false},"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1p}
```

## prints {"mode":"copy"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1p
```
