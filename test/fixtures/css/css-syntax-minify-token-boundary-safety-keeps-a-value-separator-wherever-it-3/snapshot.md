## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] percentage[4,7|4,6]integer whitespace[7,8] percentage[8,11|8,10]integer right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[4,11]
      value[0]: Percentage[4,7] value=50 integer value[4,6]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Percentage[8,11] value=25 integer value[8,10]
```

## prints {"mode":"beautify"}: code

```
a {
  b: 50% 25%;
}

```

## prints {"mode":"minify"}: code

```
a{b:50%25%}
```

## prints {"mode":"copy"}: code

```
a{b:50% 25%}
```
