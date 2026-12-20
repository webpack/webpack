## tokenizes: tokens

```
ident[0,2] comma[2,3] whitespace[3,4] hash[4,7|5,7]# left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Whitespace[3,4] value=" "
    prelude[3]: Hash[4,7] value="id" id name[5,7]
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
h1,
#id {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#id,h1{color:red}
```

## prints {"mode":"copy"}: code

```
h1, #id{color:red}
```
