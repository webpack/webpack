## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,16|10,15] semicolon[16,17] ident[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] hash[28,32|29,32]# semicolon[32,33] ident[33,38] colon[38,39] hash[39,43|40,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: AtRule[0,16] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,16] value="utf-8" value[10,15]
  rules[1]: QualifiedRule[17,20] block[18,20]
    prelude: Ident[17,18] value="a"
  rules[2]: QualifiedRule[20,44] block[21,44]
    prelude: Ident[20,21] value="b"
    declarations[0]: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Hash[28,32] value="fff" id name[29,32]
    declarations[1]: Declaration[33,43] name="color" name[33,38] value[39,43]
      value: Hash[39,43] value="333" name[40,43]
```

## prints {"mode":"beautify"}: code

```
@charset "utf-8";
a {
}
b {
  color: #fff;
  color: #333;
}

```

## prints {"mode":"minify"}: code

```
b{color:#333}
```

## prints {"mode":"minify","transforms":{"removeDeadRules":false}}: code

```
@charset "utf-8";a{}b{color:#fff;color:#333}
```

## prints {"mode":"minify","transforms":{}}: code

```
b{color:#333}
```

## prints {"mode":"copy"}: code

```
@charset "utf-8";a{}b{color:#fff;color:#333}
```
