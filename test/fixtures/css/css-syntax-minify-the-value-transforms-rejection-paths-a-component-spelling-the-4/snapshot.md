## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] ident[25,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="grid-auto-flow" name[2,16] value[17,30]
      value[0]: Function[17,25] name="var" name[17,20]
        value: Ident[21,24] value="--x"
      value[1]: Ident[25,30] value="dense"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-auto-flow: var(--x)dense;
}

```

## prints {"mode":"minify"}: code

```
a{grid-auto-flow:var(--x)dense}
```

## prints {"mode":"copy"}: code

```
a{grid-auto-flow:var(--x)dense}
```
