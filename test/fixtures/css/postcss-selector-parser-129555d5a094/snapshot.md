## tokenizes: tokens

```
hash[0,4|1,4]# hash[4,8|5,8]# hash[8,14|9,14]# hash[14,19|15,19]# left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Hash[0,4] value="one" id name[1,4]
    prelude[1]: Hash[4,8] value="two" id name[5,8]
    prelude[2]: Hash[8,14] value="three" id name[9,14]
    prelude[3]: Hash[14,19] value="four" id name[15,19]
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
#one#two#three#four {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one#two#three#four{color:red}
```

## prints {"mode":"copy"}: code

```
#one#two#three#four{color:red}
```
