## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] whitespace[26,27] ident[27,30] comma[30,31] ident[31,36] whitespace[36,37] ident[37,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="background-position" name[2,21] value[22,43]
      value[0]: Ident[22,26] value="left"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,30] value="top"
      value[3]: Comma[30,31] value=","
      value[4]: Ident[31,36] value="right"
      value[5]: Whitespace[36,37] value=" "
      value[6]: Ident[37,43] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position:
    left top,
    right bottom;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:0%0%,100%100%}
```

## prints {"mode":"copy"}: code

```
a{background-position:left top,right bottom}
```
