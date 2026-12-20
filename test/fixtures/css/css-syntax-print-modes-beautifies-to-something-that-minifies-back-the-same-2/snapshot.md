## tokenizes: tokens

```
comment[0,6|2,4|0,2]/* delim[6,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] hash[18,25|19,25]# semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[6,28]
  rules: QualifiedRule[6,28] block[9,28]
    prelude[0]: Delim[6,7] value="."
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Whitespace[8,9] value=" "
    declarations: Declaration[11,25] name="color" name[11,16] value[18,25]
      value: Hash[18,25] value="ff0000" id name[19,25]
```

## prints {"mode":"beautify"}: code

```
/*!k*/
.a {
  color: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
/*!k*/.a{color:red}
```

## prints {"mode":"copy"}: code

```
/*!k*/.a {
color: #ff0000;
}
```
