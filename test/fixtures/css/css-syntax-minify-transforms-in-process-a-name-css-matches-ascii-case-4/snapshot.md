## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,19] whitespace[19,20] ident[20,24] comma[24,25] ident[25,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="font-family" name[2,13] value[14,31]
      value[0]: Ident[14,19] value="Other"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Ident[20,24] value="Face"
      value[3]: Comma[24,25] value=","
      value[4]: Ident[25,31] value="MyFont"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family:
    Other Face,
    MyFont;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Other Face,MyFont}
```

## prints {"mode":"copy"}: code

```
a{font-family:Other Face,MyFont}
```
