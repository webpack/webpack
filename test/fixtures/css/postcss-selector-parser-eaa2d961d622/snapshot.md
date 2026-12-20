## tokenizes: tokens

```
ident[0,2] hash[2,6|3,6]# delim[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Hash[2,6] value="one" id name[3,6]
    prelude[2]: Delim[6,7] value="."
    prelude[3]: Ident[7,10] value="two"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
h1#one.two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1#one.two{color:red}
```

## prints {"mode":"copy"}: code

```
h1#one.two{color:red}
```
