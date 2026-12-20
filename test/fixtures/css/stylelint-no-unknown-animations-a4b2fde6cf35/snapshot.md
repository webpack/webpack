## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="animation" name[4,13] value[15,20]
      value: Ident[15,20] value="unset"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: unset;
}

```

## prints {"mode":"minify"}: code

```
a{animation:unset}
```

## prints {"mode":"copy"}: code

```
a { animation: unset; }
```
