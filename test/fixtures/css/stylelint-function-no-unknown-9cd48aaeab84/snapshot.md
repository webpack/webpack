## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] function[24,31|24,30] right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="animation-timeline" name[4,22] value[24,32]
      value: Function[24,32] name="scroll" name[24,30]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-timeline: scroll();
}

```

## prints {"mode":"minify"}: code

```
a{animation-timeline:scroll()}
```

## prints {"mode":"copy"}: code

```
a { animation-timeline: scroll(); }
```
