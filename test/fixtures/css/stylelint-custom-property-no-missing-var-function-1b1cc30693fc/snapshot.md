## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="animation-timeline" name[4,22] value[24,29]
      value: Ident[24,29] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timeline: --foo;
}

```

## prints {"mode":"minify"}: code

```
a{animation-timeline:--foo}
```

## prints {"mode":"copy"}: code

```
a { animation-timeline: --foo; }
```
