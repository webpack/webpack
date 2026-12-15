## tokenizes: tokens

```
ident[0,6] hash[6,10|7,10]# left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Ident[0,6] value="button"
    prelude[1]: Hash[6,10] value="one" id name[7,10]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
button#one {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
button#one{color:red}
```

## prints {"mode":"copy"}: code

```
button#one{color:red}
```
