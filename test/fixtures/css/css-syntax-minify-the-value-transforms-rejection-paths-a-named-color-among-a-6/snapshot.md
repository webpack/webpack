## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,22|6,21] ident[22,27] comma[27,28] ident[28,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="--x" name[2,5] value[6,34]
      value: Function[6,34] name="linear-gradient" name[6,21]
        value[0]: Ident[22,27] value="black"
        value[1]: Comma[27,28] value=","
        value[2]: Ident[28,33] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: linear-gradient(black, white);
}

```

## prints {"mode":"minify"}: code

```
a{--x:linear-gradient(black,white)}
```

## prints {"mode":"copy"}: code

```
a{--x:linear-gradient(black,white)}
```
