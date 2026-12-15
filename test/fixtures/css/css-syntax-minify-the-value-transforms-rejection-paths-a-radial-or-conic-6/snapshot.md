## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,35] whitespace[35,36] ident[36,38] whitespace[38,39] ident[39,42] comma[42,43] ident[43,46] comma[46,47] ident[47,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="radial-gradient" name[13,28]
        value[0]: Ident[29,35] value="circle"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Ident[36,38] value="at"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Ident[39,42] value="top"
        value[5]: Comma[42,43] value=","
        value[6]: Ident[43,46] value="red"
        value[7]: Comma[46,47] value=","
        value[8]: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(circle at top, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(circle at top,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(circle at top,red,blue)}
```
