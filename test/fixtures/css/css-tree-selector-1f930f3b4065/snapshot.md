## tokenizes: tokens

```
ident[0,1] hash[1,6|2,6]# left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[6,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Hash[1,6] value="test" id name[2,6]
    declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
      value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
a#test {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a#test{color:red}
```

## prints {"mode":"copy"}: code

```
a#test{color:red}
```
