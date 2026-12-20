## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,27] colon[27,28] function[28,37|28,36] function[37,42|37,41] number[42,43]integer right-parenthesis[43,44] comma[44,45] ident[45,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="animation-timing-function" name[2,27] value[28,55]
      value: Function[28,55] name="steps" name[28,36]
        value[0]: Function[37,44] name="calc" name[37,41]
          value: Number[42,43] value=1 integer value[42,43]
        value[1]: Comma[44,45] value=","
        value[2]: Ident[45,54] value="jump-none"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timing-function: st\65 ps(calc(1), jump-none);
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
a{animation-timing-function:st\65 ps(calc(1),jump-none)}
```
