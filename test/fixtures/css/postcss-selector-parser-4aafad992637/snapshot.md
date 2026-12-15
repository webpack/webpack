## tokenizes: tokens

```
hash[0,4|1,4]# left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude: Hash[0,4] value="one" id name[1,4]
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
#one {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one{color:red}
```

## prints {"mode":"copy"}: code

```
#one{color:red}
```
