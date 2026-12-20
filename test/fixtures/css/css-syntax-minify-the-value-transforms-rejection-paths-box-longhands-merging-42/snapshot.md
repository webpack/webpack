## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] dimension[13,16|13,15|15,16]number whitespace[16,17] ident[17,23] whitespace[23,24] ident[24,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="animation" name[2,11] value[12,32]
      value[0]: Ident[12,13] value="x"
      value[1]: Dimension[13,16] name="s" value=0.6 name[15,16] value[13,15]
      value[2]: Whitespace[16,17] value=" "
      value[3]: Ident[17,23] value="linear"
      value[4]: Whitespace[23,24] value=" "
      value[5]: Ident[24,32] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 0.6s linear infinite;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x.6s linear infinite}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
a{animation:x.6s linear infinite}
```

## prints {"mode":"copy"}: code

```
a{animation:x.6s linear infinite}
```
