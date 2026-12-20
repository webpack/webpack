## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] dimension[19,23|19,22|22,23]number whitespace[23,24] ident[24,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transition" name[2,12] value[13,35]
      value[0]: Ident[13,19] value="height"
      value[1]: Dimension[19,23] name="s" value=0.35 name[22,23] value[19,22]
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,35] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: height 0.35s ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{transition:height.35s ease-in-out}
```

## prints {"mode":"copy"}: code

```
a{transition:height.35s ease-in-out}
```
