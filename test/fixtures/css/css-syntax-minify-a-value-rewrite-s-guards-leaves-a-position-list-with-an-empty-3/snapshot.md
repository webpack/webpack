## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] ident[27,30] comma[30,31] comma[31,32] ident[32,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="background-position" name[2,21] value[22,37]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,30] value="top"
      value[3]: Comma[30,31] value=","
      value[4]: Comma[31,32] value=","
      value[5]: Ident[32,37] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: left top, , right;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:left top,,right}
```

## prints {"mode":"copy"}: code

```
a{background-position:left top,,right}
```
