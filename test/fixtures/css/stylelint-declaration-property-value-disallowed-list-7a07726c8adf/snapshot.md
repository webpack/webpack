## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="color" name[4,9] value[11,21]
      value: Ident[11,21] value="--some-red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: --some-red;
}

```

## prints {"mode":"minify"}: code

```
a{color:--some-red}
```

## prints {"mode":"copy"}: code

```
a { color: --some-red; }
```
