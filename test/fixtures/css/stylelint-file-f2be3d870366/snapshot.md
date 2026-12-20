## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] hash[13,17|14,17]# whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,18] name="color" name[6,11] value[13,17]
      value: Hash[13,17] value="FFF" id name[14,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff}
```

## prints {"mode":"copy"}: code

```
a {
  color: #FFF
}

```
