## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] dimension[21,27|21,24|24,27]integer whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="hsl" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Dimension[21,27] name="deg" value=240 integer name[24,27] value[21,24]
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="s"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from red 240deg s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{color:hsl(from red 240deg s l)}
```
