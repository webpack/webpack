## tokenizes: tokens

```
hash[0,4|1,4]# comma[4,5] whitespace[5,6] hash[6,10|7,10]# left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value="\n"
    prelude[3]: Hash[6,10] value="two" id name[7,10]
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
#one,
#two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one,#two{color:red}
```

## prints {"mode":"copy"}: code

```
#one,
#two{color:red}
```
