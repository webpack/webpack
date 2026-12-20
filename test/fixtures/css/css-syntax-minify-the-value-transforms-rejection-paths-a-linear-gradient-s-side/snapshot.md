## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,33] ident[33,37] comma[37,38] ident[38,41] comma[41,42] ident[42,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="background" name[2,12] value[13,47]
      value: Function[13,47] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="TO"
        value[1]: Whitespace[31,33] value="  "
        value[2]: Ident[33,37] value="LEFT"
        value[3]: Comma[37,38] value=","
        value[4]: Ident[38,41] value="red"
        value[5]: Comma[41,42] value=","
        value[6]: Ident[42,46] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to left, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(270deg,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(TO  LEFT,red,blue)}
```
