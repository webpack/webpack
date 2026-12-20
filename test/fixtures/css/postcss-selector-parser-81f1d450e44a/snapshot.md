## tokenizes: tokens

```
hash[0,2|1,2]# delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: Hash[0,2] value="x" id name[1,2]
    prelude[1]: Delim[2,3] value="."
    prelude[2]: Ident[3,4] value="y"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
#x.y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#x.y{color:red}
```

## prints {"mode":"copy"}: code

```
#x.y{color:red}
```
