## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] hash[38,45|39,45]# semicolon[45,46] ident[46,52] colon[52,53] dimension[53,56|53,54|54,56]integer right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,30] block[18,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,18] value="-webkit-autofill"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
  rules[1]: QualifiedRule[30,57] block[31,57]
    prelude: Ident[30,31] value="a"
    declarations[0]: Declaration[32,45] name="color" name[32,37] value[38,45]
      value: Hash[38,45] value="ffffff" id name[39,45]
    declarations[1]: Declaration[46,56] name="margin" name[46,52] value[53,56]
      value: Dimension[53,56] name="px" value=1 integer name[54,56] value[53,54]
```

## prints {"mode":"beautify"}: code

```
a:-webkit-autofill {
  color: blue;
}
a {
  color: #ffffff;
  margin: 1px;
}

```

## prints {"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1px}
```

## prints {"environment":{"browsers":["firefox 120"]},"mergeDistantRules":true,"convertApproximateColors":true,"mode":"minify"}: code

```
a:-webkit-autofill{color:blue}a{color:#fff;margin:1px}
```

## prints {"mode":"copy"}: code

```
a:-webkit-autofill{color:blue}a{color:#ffffff;margin:1px}
```
