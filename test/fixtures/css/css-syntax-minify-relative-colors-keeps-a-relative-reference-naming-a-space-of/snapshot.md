## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,27] whitespace[27,28] ident[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] ident[32,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="color" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Ident[19,22] value="red"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Ident[23,27] value="--my"
        value[5]: Whitespace[27,28] value=" "
        value[6]: Ident[28,29] value="r"
        value[7]: Whitespace[29,30] value=" "
        value[8]: Ident[30,31] value="g"
        value[9]: Whitespace[31,32] value=" "
        value[10]: Ident[32,33] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(from red --my r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(from red --my r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:color(from red --my r g b)}
```
