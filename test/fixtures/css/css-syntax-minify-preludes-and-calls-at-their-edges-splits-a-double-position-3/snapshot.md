## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] number[33,34]integer whitespace[34,35] percentage[35,38|35,37]integer comma[38,39] ident[39,43] whitespace[43,44] percentage[44,48|44,47]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="background" name[2,12] value[13,49]
      value: Function[13,49] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Number[33,34] value=0 integer value[33,34]
        value[3]: Whitespace[34,35] value=" "
        value[4]: Percentage[35,38] value=10 integer value[35,37]
        value[5]: Comma[38,39] value=","
        value[6]: Ident[39,43] value="blue"
        value[7]: Whitespace[43,44] value=" "
        value[8]: Percentage[44,48] value=100 integer value[44,47]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 0 10%, blue 100%);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0 10%,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{background:linear-gradient(red 0,red 10%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 0 10%,blue 100%)}
```
