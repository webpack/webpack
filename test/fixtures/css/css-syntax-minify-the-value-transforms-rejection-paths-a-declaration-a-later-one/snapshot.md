## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# semicolon[12,13] ident[13,18] colon[18,19] hash[19,23|20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="fff" id name[9,12]
    declarations[1]: Declaration[13,23] name="color" name[13,18] value[19,23]
      value: Hash[19,23] value="333" name[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
  color: #333;
}

```

## prints {"mode":"minify"}: code

```
a{color:#333}
```

## prints {"mode":"copy"}: code

```
a{color:#fff;color:#333}
```
