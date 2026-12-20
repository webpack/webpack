## tokenizes: tokens

```
comment[0,6|2,4|0,2]/* delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] hash[15,22|16,22]# right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[6,23]
  rules: QualifiedRule[6,23] block[8,23]
    prelude[0]: Delim[6,7] value="."
    prelude[1]: Ident[7,8] value="a"
    declarations: Declaration[9,22] name="color" name[9,14] value[15,22]
      value: Hash[15,22] value="ff0000" id name[16,22]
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
/*!k*/.a{color:#ff0000}
```
