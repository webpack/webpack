## tokenizes: tokens

```
hash[0,4|1,4]# hash[4,8|5,8]# comma[8,9] hash[9,15|10,15]# hash[15,20|16,20]# left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Hash[4,8] value="two" id name[5,8]
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Hash[9,15] value="three" id name[10,15]
    prelude[4]: Hash[15,20] value="four" id name[16,20]
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
#one#two,
#three#four {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one#two,#three#four{color:red}
```

## prints {"mode":"copy"}: code

```
#one#two,#three#four{color:red}
```
