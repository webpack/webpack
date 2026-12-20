## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] whitespace[26,27] percentage[27,30|27,29]integer whitespace[30,31] ident[31,34] comma[34,35] whitespace[35,36] ident[36,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="color" name[2,7] value[8,41]
      value: Function[8,41] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Whitespace[26,27] value=" "
        value[5]: Percentage[27,30] value=25 integer value[27,29]
        value[6]: Whitespace[30,31] value=" "
        value[7]: Ident[31,34] value="red"
        value[8]: Comma[34,35] value=","
        value[9]: Whitespace[35,36] value=" "
        value[10]: Ident[36,40] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, 25% red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:#4000bf}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb, 25% red, blue)}
```
