## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] dimension[24,28|24,25|25,28]integer whitespace[28,29] number[29,30]integer whitespace[30,31] number[31,32]integer right-parenthesis[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,28] name="deg" value=1 integer name[25,28] value[24,25]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,30] value=1 integer value[29,30]
        value[7]: Whitespace[30,31] value=" "
        value[8]: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red 1deg 1 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:#030303}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from red 1deg 1 1) }
```
