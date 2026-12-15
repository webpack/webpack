## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,34] comma[34,35] ident[35,38] whitespace[38,39] percentage[39,42|39,41]integer whitespace[42,43] percentage[43,46|43,45]integer comma[46,47] ident[47,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="background" name[2,12] value[13,52]
      value: Function[13,52] name="linear-gradient" name[13,28]
        value[0]: Ident[29,34] value="green"
        value[1]: Comma[34,35] value=","
        value[2]: Ident[35,38] value="red"
        value[3]: Whitespace[38,39] value=" "
        value[4]: Percentage[39,42] value=30 integer value[39,41]
        value[5]: Whitespace[42,43] value=" "
        value[6]: Percentage[43,46] value=40 integer value[43,45]
        value[7]: Comma[46,47] value=","
        value[8]: Ident[47,51] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(green, red 30% 40%, pink);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(green,red 30% 40%,pink)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
a{background:linear-gradient(green,red 30%,red 40%,pink)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(green,red 30% 40%,pink)}
```
