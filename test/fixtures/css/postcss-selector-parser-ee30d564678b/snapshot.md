## tokenizes: tokens

```
hash[0,4|1,4]# hash[4,8|5,8]# left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Hash[4,8] value="two" id name[5,8]
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
#one#two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one#two{color:red}
```

## prints {"mode":"copy"}: code

```
#one#two{color:red}
```
