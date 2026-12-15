## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] ident[35,40] comma[40,41] ident[41,44] whitespace[44,45] percentage[45,48|45,47]integer whitespace[48,49] percentage[49,52|49,51]integer comma[52,53] ident[53,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="background-image" name[2,18] value[19,58]
      value: Function[19,58] name="linear-gradient" name[19,34]
        value[0]: Ident[35,40] value="green"
        value[1]: Comma[40,41] value=","
        value[2]: Ident[41,44] value="red"
        value[3]: Whitespace[44,45] value=" "
        value[4]: Percentage[45,48] value=30 integer value[45,47]
        value[5]: Whitespace[48,49] value=" "
        value[6]: Percentage[49,52] value=40 integer value[49,51]
        value[7]: Comma[52,53] value=","
        value[8]: Ident[53,57] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(green, red 30% 40%, pink);
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(green,red 30% 40%,pink)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 71"]}}: code

```
a{background-image:linear-gradient(green,red 30%,red 40%,pink)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 72"]}}: code

```
a{background-image:linear-gradient(green,red 30% 40%,pink)}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(green,red 30% 40%,pink)}
```
