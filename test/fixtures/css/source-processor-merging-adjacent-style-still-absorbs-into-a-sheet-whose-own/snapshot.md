## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,18|12,17] semicolon[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] hash[39,43|40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: AtRule[0,18] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,18] value="x.css" value[12,17]
  rules[1]: QualifiedRule[19,31] block[20,31]
    prelude: Ident[19,20] value="a"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
  rules[2]: QualifiedRule[31,44] block[32,44]
    prelude: Ident[31,32] value="b"
    declarations: Declaration[33,43] name="color" name[33,38] value[39,43]
      value: Hash[39,43] value="00f" name[40,43]
```

## prints {"mode":"beautify"}: code

```
@import url(x.css);
a {
  color: red;
}
b {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
@import url(x.css);a{color:red}b{color:#00f}
```

## prints {"mode":"copy"}: code

```
@import url(x.css);a{color:red}b{color:#00f}
```
