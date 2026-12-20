## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] percentage[18,21|18,20]integer delim[21,22] ident[22,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="background" name[2,12] value[13,27]
      value[0]: Ident[13,17] value="none"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Percentage[18,21] value=50 integer value[18,20]
      value[3]: Delim[21,22] value="/"
      value[4]: Ident[22,27] value="cover"
```

## prints {"mode":"beautify"}: code

```
a {
  background: none 50%/cover;
}

```

## prints {"mode":"minify"}: code

```
a{background:none 50%/cover}
```

## prints {"mode":"copy"}: code

```
a{background:none 50%/cover}
```
