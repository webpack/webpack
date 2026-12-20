## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] function[26,30|26,29] number[30,31]integer whitespace[31,32] number[32,33]integer right-parenthesis[33,34] comma[34,35] ident[35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="color" name[2,7] value[8,39]
      value: Function[8,39] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Function[26,34] name="rgb" name[26,29]
          value[0]: Number[30,31] value=1 integer value[30,31]
          value[1]: Whitespace[31,32] value=" "
          value[2]: Number[32,33] value=2 integer value[32,33]
        value[5]: Comma[34,35] value=","
        value[6]: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, rgb(1 2), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,rgb(1 2),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,rgb(1 2),red)}
```
