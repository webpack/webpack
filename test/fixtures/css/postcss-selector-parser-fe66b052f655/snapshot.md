## tokenizes: tokens

```
ident[0,2] hash[2,6|3,6]# comma[6,7] whitespace[7,8] ident[8,10] hash[10,14|11,14]# left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Hash[2,6] value="one" id name[3,6]
    prelude[2]: Comma[6,7] value=","
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,10] value="h2"
    prelude[5]: Hash[10,14] value="two" id name[11,14]
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
h1#one,
h2#two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1#one,h2#two{color:red}
```

## prints {"mode":"copy"}: code

```
h1#one, h2#two{color:red}
```
