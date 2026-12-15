## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,39|13,38] ident[39,41] whitespace[41,42] ident[42,47] comma[47,48] ident[48,51] comma[51,52] ident[52,56] whitespace[56,57] dimension[57,61|57,59|59,61]integer right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,62] name="background" name[2,12] value[13,62]
      value: Function[13,62] name="repeating-linear-gradient" name[13,38]
        value[0]: Ident[39,41] value="to"
        value[1]: Whitespace[41,42] value=" "
        value[2]: Ident[42,47] value="right"
        value[3]: Comma[47,48] value=","
        value[4]: Ident[48,51] value="red"
        value[5]: Comma[51,52] value=","
        value[6]: Ident[52,56] value="blue"
        value[7]: Whitespace[56,57] value=" "
        value[8]: Dimension[57,61] name="px" value=10 integer name[59,61] value[57,59]
```

## prints {"mode":"beautify"}: code

```
a {
  background: repeating-linear-gradient(to right, red, blue 10px);
}

```

## prints {"mode":"minify"}: code

```
a{background:repeating-linear-gradient(90deg,red,blue 10px)}
```

## prints {"mode":"copy"}: code

```
a{background:repeating-linear-gradient(to right,red,blue 10px)}
```
