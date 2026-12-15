## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] ident[17,20] right-parenthesis[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] ident[24,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transition" name[2,12] value[13,31]
      value[0]: Function[13,21] name="var" name[13,16]
        value: Ident[17,20] value="--p"
      value[1]: Dimension[21,23] name="s" value=2 integer name[22,23] value[21,22]
      value[2]: Whitespace[23,24] value=" "
      value[3]: Ident[24,31] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: var(--p)2s opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:var(--p)2s opacity}
```

## prints {"mode":"copy"}: code

```
a{transition:var(--p)2s opacity}
```
