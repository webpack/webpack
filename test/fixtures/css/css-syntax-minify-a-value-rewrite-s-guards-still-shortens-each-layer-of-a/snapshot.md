## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] ident[27,30] whitespace[30,31] comma[31,32] whitespace[32,33] ident[33,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="background-position" name[2,21] value[22,38]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,30] value="top"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,38] value="right"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    left top,
    right;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%0%,100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left top , right}
```
