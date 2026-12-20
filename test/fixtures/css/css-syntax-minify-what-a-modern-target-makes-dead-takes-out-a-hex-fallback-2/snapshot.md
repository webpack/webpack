## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] hash[26,35|27,35]# right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,17] name="x" name[14,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
  rules[2]: QualifiedRule[18,36] block[19,36]
    prelude: Ident[18,19] value="a"
    declarations: Declaration[20,35] name="color" name[20,25] value[26,35]
      value: Hash[26,35] value="ff000080" id name[27,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  x: 1;
}
a {
  color: #ff000080;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{x:1}a{color:#ff000080}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
b{x:1}a{color:#ff000080}
```

## prints {"mode":"copy"}: code

```
a{color:red}b{x:1}a{color:#ff000080}
```
