## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] percentage[12,15|12,14]integer whitespace[15,16] percentage[16,18|16,17]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="translate" name[2,11] value[12,18]
      value[0]: Percentage[12,15] value=10 integer value[12,14]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Percentage[16,18] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 10% 0%;
}

```

## prints {"mode":"minify"}: code

```
a{translate:10%0%}
```

## prints {"mode":"copy"}: code

```
a{translate:10% 0%}
```
