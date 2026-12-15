## tokenizes: tokens

```
ident[0,3] hash[3,7|4,7]# delim[7,8] ident[8,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,3] value="one"
    prelude[1]: Hash[3,7] value="two" id name[4,7]
    prelude[2]: Delim[7,8] value="."
    prelude[3]: Ident[8,13] value="three"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
one#two.three {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
one#two.three{color:red}
```

## prints {"mode":"copy"}: code

```
one#two.three{color:red}
```
