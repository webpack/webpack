## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] semicolon[29,30] ident[30,46] colon[46,47] function[47,51|47,50] ident[51,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="margin-block-start" name[2,20] value[21,29]
      value: Function[21,29] name="var" name[21,24]
        value: Ident[25,28] value="--x"
    declarations[1]: Declaration[30,55] name="margin-block-end" name[30,46] value[47,55]
      value: Function[47,55] name="var" name[47,50]
        value: Ident[51,54] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-block-start: var(--x);
  margin-block-end: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{margin-block-start:var(--x);margin-block-end:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{margin-block-start:var(--x);margin-block-end:var(--x)}
```
