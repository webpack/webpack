## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] ident[25,28] comma[28,29] ident[29,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hwb"
        value[3]: Comma[24,25] value=","
        value[4]: Ident[25,28] value="red"
        value[5]: Comma[28,29] value=","
        value[6]: Ident[29,33] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hwb, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0f}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hwb,red,blue)}
```
