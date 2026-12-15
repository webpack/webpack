## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,37] comma[37,38] ident[38,41] comma[41,42] ident[42,46] whitespace[46,47] percentage[47,51|47,50]integer right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,37] value="right"
        value[3]: Comma[37,38] value=","
        value[4]: Ident[38,41] value="red"
        value[5]: Comma[41,42] value=","
        value[6]: Ident[42,46] value="blue"
        value[7]: Whitespace[46,47] value=" "
        value[8]: Percentage[47,51] value=100 integer value[47,50]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to right, red, blue 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(90deg,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to right,red,blue 100%)}
```
