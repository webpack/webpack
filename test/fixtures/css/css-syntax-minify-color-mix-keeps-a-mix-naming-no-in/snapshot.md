## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,22] comma[22,23] ident[23,26] comma[26,27] ident[27,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="color-mix" name[8,17]
        value[0]: Ident[18,22] value="srgb"
        value[1]: Comma[22,23] value=","
        value[2]: Ident[23,26] value="red"
        value[3]: Comma[26,27] value=","
        value[4]: Ident[27,31] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(srgb, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(srgb,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(srgb,red,blue)}
```
