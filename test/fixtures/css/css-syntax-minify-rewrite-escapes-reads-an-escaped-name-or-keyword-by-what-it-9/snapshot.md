## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,27] colon[27,28] function[28,34|28,33] function[34,39|34,38] number[39,40]integer right-parenthesis[40,41] comma[41,42] ident[42,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="animation-timing-function" name[2,27] value[28,55]
      value: Function[28,55] name="steps" name[28,33]
        value[0]: Function[34,41] name="calc" name[34,38]
          value: Number[39,40] value=1 integer value[39,40]
        value[1]: Comma[41,42] value=","
        value[2]: Ident[42,54] value="jump-none"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timing-function: steps(calc(1), j\75 mp-none);
}

```

## prints {"mode":"minify"}: code

```
a{animation-timing-function:steps(calc(1),jump-none)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{animation-timing-function:steps(calc(1),jump-none)}
```

## prints {"mode":"copy"}: code

```
a{animation-timing-function:steps(calc(1),j\75 mp-none)}
```
