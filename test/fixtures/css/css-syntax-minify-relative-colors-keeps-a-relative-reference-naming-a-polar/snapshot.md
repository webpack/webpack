## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] ident[19,22] whitespace[22,23] ident[23,28] whitespace[28,29] ident[29,30] whitespace[30,31] ident[31,32] whitespace[32,33] ident[33,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="color" name[2,7] value[8,35]
      value: Function[8,35] name="color" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Ident[19,22] value="red"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Ident[23,28] value="oklch"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Ident[29,30] value="r"
        value[7]: Whitespace[30,31] value=" "
        value[8]: Ident[31,32] value="g"
        value[9]: Whitespace[32,33] value=" "
        value[10]: Ident[33,34] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(from red oklch r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(from red oklch r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:color(from red oklch r g b)}
```
