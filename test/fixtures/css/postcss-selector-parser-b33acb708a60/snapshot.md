## tokenizes: tokens

```
delim[0,1] hash[1,6|2,6]# whitespace[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Hash[1,6] value="z98y" id name[2,6]
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
*#z98y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#z98y{color:red}
```

## prints {"mode":"copy"}: code

```
*#z98y {color:red}
```
