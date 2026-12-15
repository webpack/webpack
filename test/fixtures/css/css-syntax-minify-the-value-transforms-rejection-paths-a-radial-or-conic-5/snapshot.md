## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,35] whitespace[35,36] ident[36,38] whitespace[38,39] function[39,43|39,42] ident[43,46] right-parenthesis[46,47] comma[47,48] ident[48,51] comma[51,52] ident[52,56] right-parenthesis[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,57] name="background" name[2,12] value[13,57]
      value: Function[13,57] name="radial-gradient" name[13,28]
        value[0]: Ident[29,35] value="circle"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Ident[36,38] value="at"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Function[39,47] name="var" name[39,42]
          value: Ident[43,46] value="--p"
        value[5]: Comma[47,48] value=","
        value[6]: Ident[48,51] value="red"
        value[7]: Comma[51,52] value=","
        value[8]: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(circle at var(--p), red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(circle at var(--p),red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(circle at var(--p),red,blue)}
```
