## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,38] comma[38,39] ident[39,42] comma[42,43] ident[43,47] whitespace[47,48] percentage[48,52|48,51]integer right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="background" name[2,12] value[13,53]
      value: Function[13,53] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,38] value="bottom"
        value[3]: Comma[38,39] value=","
        value[4]: Ident[39,42] value="red"
        value[5]: Comma[42,43] value=","
        value[6]: Ident[43,47] value="blue"
        value[7]: Whitespace[47,48] value=" "
        value[8]: Percentage[48,52] value=100 integer value[48,51]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to bottom, red, blue 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to bottom,red,blue 100%)}
```
