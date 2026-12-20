## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] hash[18,27|19,27]# right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,27] name="color" name[12,17] value[18,27]
      value: Hash[18,27] value="ff000080" id name[19,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: #ff000080;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:#ff000080}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:#ff000080}
```
