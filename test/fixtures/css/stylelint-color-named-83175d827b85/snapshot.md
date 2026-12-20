## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="my-other-property" name[4,21] value[23,27]
      value: Ident[23,27] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  my-other-property: blue;
}

```

## prints {"mode":"minify"}: code

```
a{my-other-property:blue}
```

## prints {"mode":"copy"}: code

```
a { my-other-property: blue; }
```
