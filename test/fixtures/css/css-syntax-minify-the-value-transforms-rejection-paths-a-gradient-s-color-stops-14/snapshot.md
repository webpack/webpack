## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,41|37,40]integer comma[41,42] ident[42,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="background" name[2,12] value[13,47]
      value: Function[13,47] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,36] value=50 integer value[33,35]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Percentage[37,41] value=100 integer value[37,40]
        value[5]: Comma[41,42] value=","
        value[6]: Ident[42,46] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 50% 100%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 50% 100%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 50% 100%,blue)}
```
