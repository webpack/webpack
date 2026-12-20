## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,13] whitespace[13,14] ident[14,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="--x" name[2,5] value[6,18]
      value[0]: Ident[6,13] value="DISPLAY"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,18] value="GRID"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: DISPLAY GRID;
}

```

## prints {"mode":"minify"}: code

```
a{--x:DISPLAY GRID}
```

## prints {"mode":"copy"}: code

```
a{--x:DISPLAY GRID}
```
