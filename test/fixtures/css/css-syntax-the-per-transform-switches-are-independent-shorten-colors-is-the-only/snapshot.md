## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] hash[9,16|10,16]# right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,16] name="color" name[3,8] value[9,16]
      value: Hash[9,16] value="ffffff" id name[10,16]
```

## prints {"mode":"minify"}: code

```
.a{color:#fff}
```

## prints {"mode":"minify","transforms":{"shortenColors":false}}: code

```
.a{color:#ffffff}
```
