## tokenizes: tokens

```
whitespace[0,2] hash[2,5|3,5]# whitespace[5,8] comma[8,9] whitespace[9,11] hash[11,14|12,14]# whitespace[14,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[2,28] block[17,28]
    prelude[0]: Hash[2,5] value="h1" id name[3,5]
    prelude[1]: Whitespace[5,8] value="   "
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Whitespace[9,11] value="  "
    prelude[4]: Hash[11,14] value="h2" id name[12,14]
    prelude[5]: Whitespace[14,17] value="   "
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
#h1 , #h2 {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
#h1,#h2{color:red}
```

## prints {"mode":"copy"}: code

```
  #h1   ,  #h2   {color:red}
```
