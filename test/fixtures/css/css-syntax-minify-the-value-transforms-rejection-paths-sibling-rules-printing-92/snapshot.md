## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: QualifiedRule[17,41] block[18,41]
    prelude: Ident[17,18] value="a"
    declarations: Declaration[19,40] name="background-image" name[19,35] value[36,40]
      value: Ident[36,40] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
}
a {
  background-image: none;
}

```

## prints {"mode":"minify"}: code

```
a{background:red}a{background-image:none}
```

## prints {"mode":"copy"}: code

```
a{background:red}a{background-image:none}
```
