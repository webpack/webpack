## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,35] whitespace[35,36] ident[36,38] whitespace[38,39] ident[39,45] comma[45,46] ident[46,49] comma[49,50] ident[50,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="background" name[2,12] value[13,55]
      value: Function[13,55] name="radial-gradient" name[13,28]
        value[0]: Ident[29,35] value="circle"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Ident[36,38] value="at"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Ident[39,45] value="center"
        value[5]: Comma[45,46] value=","
        value[6]: Ident[46,49] value="red"
        value[7]: Comma[49,50] value=","
        value[8]: Ident[50,54] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(circle at center, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(circle,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(circle at center,red,blue)}
```
