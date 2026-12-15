## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,34] comma[34,35] ident[35,38] whitespace[38,39] percentage[39,42|39,41]integer comma[42,43] ident[43,46] whitespace[46,47] percentage[47,50|47,49]integer comma[50,51] ident[51,55] right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,56] name="background" name[2,12] value[13,56]
      value: Function[13,56] name="linear-gradient" name[13,28]
        value[0]: Ident[29,34] value="green"
        value[1]: Comma[34,35] value=","
        value[2]: Ident[35,38] value="red"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Percentage[39,42] value=30 integer value[39,41]
        value[5]: Comma[42,43] value=","
        value[6]: Ident[43,46] value="red"
        value[7]: Whitespace[46,47] value=" "
        value[8]: Percentage[47,50] value=40 integer value[47,49]
        value[9]: Comma[50,51] value=","
        value[10]: Ident[51,55] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(green, red 30%, red 40%, pink);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(green,red 30% 40%,pink)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{background:linear-gradient(green,red 30% 40%,pink)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(green,red 30%,red 40%,pink)}
```
