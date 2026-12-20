## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,44|28,43] ident[44,47] whitespace[47,48] dimension[48,52|48,49|49,52]integer comma[52,53] ident[53,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,58] name="background" name[17,27] value[28,58]
      value: Function[28,58] name="linear-gradient" name[28,43]
        value[0]: Ident[44,47] value="red"
        value[1]: Whitespace[47,48] value=" "
        value[2]: Dimension[48,52] name="foo" value=1 integer name[49,52] value[48,49]
        value[3]: Comma[52,53] value=","
        value[4]: Ident[53,57] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: linear-gradient(red 1foo, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:linear-gradient(red 1foo,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background:red;background:linear-gradient(red 1foo,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:linear-gradient(red 1foo,blue)}
```
