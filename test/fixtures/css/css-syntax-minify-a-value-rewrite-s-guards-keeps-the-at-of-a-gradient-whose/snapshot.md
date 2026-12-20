## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] ident[33,35] whitespace[35,36] ident[36,42] comma[42,43] ident[43,47] right-parenthesis[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,48] name="background" name[2,12] value[13,48]
      value: Function[13,48] name="radial-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Ident[33,35] value="at"
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,42] value="center"
        value[5]: Comma[42,43] value=","
        value[6]: Ident[43,47] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(red at center, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(red at center,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(red at center,blue)}
```
