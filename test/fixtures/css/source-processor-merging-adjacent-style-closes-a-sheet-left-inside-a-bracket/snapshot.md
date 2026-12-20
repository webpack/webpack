## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer comma[13,14] number[14,15]integer comma[15,16] number[16,17]integer right-curly-bracket[17,18] right-parenthesis[18,19] right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] hash[28,32|29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="color" name[2,7] value[8,19]
      value: Function[8,19] name="rgb" name[8,11]
        value[0]: Number[12,13] value=1 integer value[12,13]
        value[1]: Comma[13,14] value=","
        value[2]: Number[14,15] value=2 integer value[14,15]
        value[3]: Comma[15,16] value=","
        value[4]: Number[16,17] value=3 integer value[16,17]
        value[5]: RightCurlyBracket[17,18] value="}"
  rules[1]: QualifiedRule[20,33] block[21,33]
    prelude: Ident[20,21] value="b"
    declarations: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Hash[28,32] value="00f" name[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(1, 2, 3});
}
b {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(1,2,3})}b{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(1,2,3})}b{color:#00f}
```
