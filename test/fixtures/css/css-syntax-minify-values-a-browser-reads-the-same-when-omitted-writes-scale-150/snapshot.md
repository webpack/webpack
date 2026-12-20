## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] percentage[8,12|8,11]integer whitespace[12,13] percentage[13,17|13,16]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="scale" name[2,7] value[8,17]
      value[0]: Percentage[8,12] value=150 integer value[8,11]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Percentage[13,17] value=150 integer value[13,16]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: 150% 150%;
}

```

## prints {"mode":"minify"}: code

```
a{scale:1.5}
```

## prints {"mode":"copy"}: code

```
a{scale:150% 150%}
```
