## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] url[13,19|17,18] right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] hash[28,32|29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="background" name[2,12] value[13,19]
      value: Url[13,19] value="x" value[17,18]
  rules[1]: QualifiedRule[20,33] block[21,33]
    prelude: Ident[20,21] value="c"
    declarations: Declaration[22,32] name="color" name[22,27] value[28,32]
      value: Hash[28,32] value="00f" name[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url(x);
}
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{background:url(x)}c{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{background:url(x)}c{color:#00f}
```
