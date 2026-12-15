## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,35] whitespace[35,36] ident[36,38] whitespace[38,39] ident[39,44] comma[44,45] ident[45,48] comma[48,49] ident[49,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="background" name[2,12] value[13,54]
      value: Function[13,54] name="radial-gradient" name[13,28]
        value[0]: Ident[29,35] value="circle"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Ident[36,38] value="at"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Ident[39,44] value="right"
        value[5]: Comma[44,45] value=","
        value[6]: Ident[45,48] value="red"
        value[7]: Comma[48,49] value=","
        value[8]: Ident[49,53] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(circle at right, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(circle at right,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(circle at right,red,blue)}
```
