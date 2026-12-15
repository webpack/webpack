## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,18] semicolon[18,19] ident[19,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="border-left" name[2,13] value[14,18]
      value: Ident[14,18] value="none"
    declarations[1]: Declaration[19,38] name="border-left-width" name[19,36] value[37,38]
      value: Number[37,38] value=0 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  border-left: none;
  border-left-width: 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-left:0}
```

## prints {"mode":"copy"}: code

```
a{border-left:none;border-left-width:0}
```
