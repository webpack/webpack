## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,33] whitespace[33,34] ident[34,37] comma[37,38] ident[38,41] comma[41,42] ident[42,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="color" name[2,7] value[8,47]
      value: Function[8,47] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,33] value="sideways"
        value[5]: Whitespace[33,34] value=" "
        value[6]: Ident[34,37] value="hue"
        value[7]: Comma[37,38] value=","
        value[8]: Ident[38,41] value="red"
        value[9]: Comma[41,42] value=","
        value[10]: Ident[42,46] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl sideways hue, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl sideways hue,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl sideways hue,red,blue)}
```
