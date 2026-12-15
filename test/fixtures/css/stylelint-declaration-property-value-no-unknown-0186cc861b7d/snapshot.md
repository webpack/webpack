## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="view-timeline-name" name[4,22] value[24,27]
      value: Ident[24,27] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  view-timeline-name: foo;
}

```

## prints {"mode":"minify"}: code

```
a{view-timeline-name:foo}
```

## prints {"mode":"copy"}: code

```
a { view-timeline-name: foo; }
```
