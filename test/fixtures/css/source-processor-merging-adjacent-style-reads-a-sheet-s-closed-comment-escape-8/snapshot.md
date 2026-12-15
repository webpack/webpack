## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] right-square-bracket[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] hash[14,18|15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules[0]: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,4] value="["
      value: Ident[2,3] value="x"
  rules[1]: QualifiedRule[6,19] block[7,19]
    prelude: Ident[6,7] value="c"
    declarations: Declaration[8,18] name="color" name[8,13] value[14,18]
      value: Hash[14,18] value="00f" name[15,18]
```

## prints {"mode":"beautify"}: code

```
a[x] {
}
c {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
c{color:#00f}
```

## prints {"mode":"copy"}: code

```
a[x]{}c{color:#00f}
```
