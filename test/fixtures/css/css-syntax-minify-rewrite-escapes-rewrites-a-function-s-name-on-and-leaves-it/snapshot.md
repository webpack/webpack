## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] dimension[22,27|22,23|23,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="transform" name[2,11] value[12,28]
      value: Function[12,28] name="rotate" name[12,21]
        value: Dimension[22,27] name="turn" value=1 integer name[23,27] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rot\61 te(1turn);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(1turn)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":false}}: code

```
a{transform:rot\61 te(1turn)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"rewriteEscapes":true}}: code

```
a{transform:rotate(1turn)}
```

## prints {"mode":"copy"}: code

```
a{transform:rot\61 te(1turn)}
```
