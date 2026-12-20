## tokenizes: tokens

```
hash[0,4|1,4]# delim[4,5] ident[5,8] delim[8,9] ident[9,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Delim[4,5] value="."
    prelude[2]: Ident[5,8] value="two"
    prelude[3]: Delim[8,9] value="."
    prelude[4]: Ident[9,14] value="three"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
#one.two.three {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one.two.three{color:red}
```

## prints {"mode":"copy"}: code

```
#one.two.three{color:red}
```
