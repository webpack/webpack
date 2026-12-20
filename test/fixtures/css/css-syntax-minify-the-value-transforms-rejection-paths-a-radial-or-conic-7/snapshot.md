## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="background" name[2,12] value[13,39]
      value: Function[13,39] name="radial-gradient" name[13,28]
        value[0]: Ident[29,31] value="at"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,38] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  background: radial-gradient(at center);
}

```

## prints {"mode":"minify"}: code

```
a{background:radial-gradient(at center)}
```

## prints {"mode":"copy"}: code

```
a{background:radial-gradient(at center)}
```
