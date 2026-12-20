## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] delim[12,13] delim[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] hash[24,28|25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,16] block[14,16]
    prelude[0]: Delim[12,13] value="@"
    prelude[1]: Delim[13,14] value="-"
  rules[2]: QualifiedRule[16,29] block[17,29]
    prelude: Ident[16,17] value="c"
    declarations: Declaration[18,28] name="color" name[18,23] value[24,28]
      value: Hash[24,28] value="00f" name[25,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
@/**/- {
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
a{color:red}@-{}c{color:#00f}
```
