## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="TRANSITION-PROPERTY" name[4,23] value[25,36]
      value: Ident[25,36] value="INLINE-SIZE"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: INLINE-SIZE;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:INLINE-SIZE}
```

## prints {"mode":"copy"}: code

```
a { TRANSITION-PROPERTY: INLINE-SIZE; }
```
