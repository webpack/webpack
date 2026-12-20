## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,26] whitespace[26,27] ident[27,28] whitespace[28,29] ident[29,30] comma[30,31] ident[31,34] comma[34,35] ident[35,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="color" name[2,7] value[8,40]
      value: Function[8,40] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,26] value="a"
        value[5]: Whitespace[26,27] value=" "
        value[6]: Ident[27,28] value="b"
        value[7]: Whitespace[28,29] value=" "
        value[8]: Ident[29,30] value="c"
        value[9]: Comma[30,31] value=","
        value[10]: Ident[31,34] value="red"
        value[11]: Comma[34,35] value=","
        value[12]: Ident[35,39] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl a b c, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl a b c,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl a b c,red,blue)}
```
