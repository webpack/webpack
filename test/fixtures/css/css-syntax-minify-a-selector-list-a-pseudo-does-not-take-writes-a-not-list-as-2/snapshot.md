## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,23] colon[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[12,28]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,11] value="lead"
    declarations: Declaration[13,27] name="margin-top" name[13,23] value[24,27]
      value: Dimension[24,27] name="em" value=1 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
p:not(.lead) {
  margin-top: 1em;
}

```

## prints {"mode":"minify"}: code

```
p:not(.lead){margin-top:1em}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 80"]}}: code

```
p:not(.lead){margin-top:1em}
```

## prints {"mode":"copy"}: code

```
p:not(.lead){margin-top:1em}
```
