## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] right-curly-bracket[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] hash[23,27|24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,15] block[13,15]
    prelude: RightCurlyBracket[12,13] value="}"
  rules[2]: QualifiedRule[15,28] block[16,28]
    prelude: Ident[15,16] value="c"
    declarations: Declaration[17,27] name="color" name[17,22] value[23,27]
      value: Hash[23,27] value="00f" name[24,27]
```

## parses: errors

```
warning[12,13]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
} {
}
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}c{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{color:red}}{}c{color:#00f}
```
