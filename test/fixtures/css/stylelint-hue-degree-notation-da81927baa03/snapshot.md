## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] dimension[24,30|24,27|27,30]integer whitespace[30,31] ident[31,32] whitespace[32,33] ident[33,34] right-parenthesis[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Dimension[24,30] name="deg" value=120 integer name[27,30] value[24,27]
        value[5]: Whitespace[30,31] value=" "
        value[6]: Ident[31,32] value="s"
        value[7]: Whitespace[32,33] value=" "
        value[8]: Ident[33,34] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red 120deg s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0f0}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(from red 120deg s l) }
```
