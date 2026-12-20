## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,44|28,43] ident[44,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer comma[51,52] ident[52,56] whitespace[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,61] name="background" name[17,27] value[28,61]
      value: Function[28,61] name="linear-gradient" name[28,43]
        value[0]: Ident[44,47] value="red"
        value[1]: Whitespace[47,48] value=" "
        value[2]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
        value[3]: Comma[51,52] value=","
        value[4]: Ident[52,56] value="blue"
        value[5]: Whitespace[56,57] value=" "
        value[6]: Dimension[57,60] name="em" value=2 integer name[58,60] value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  background: red;
  background: linear-gradient(red 1px, blue 2em);
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:linear-gradient(red 1px,blue 2em)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background:linear-gradient(red 1px,blue 2em)}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:linear-gradient(red 1px,blue 2em)}
```
