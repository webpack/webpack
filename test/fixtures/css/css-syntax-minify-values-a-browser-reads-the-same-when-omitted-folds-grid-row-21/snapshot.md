## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] function[11,15|11,14] ident[15,18] right-parenthesis[18,19] semicolon[19,20] ident[20,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="grid-row" name[2,10] value[11,19]
      value: Function[11,19] name="var" name[11,14]
        value: Ident[15,18] value="--r"
    declarations[1]: Declaration[20,33] name="grid-column" name[20,31] value[32,33]
      value: Number[32,33] value=1 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: var(--r);
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:var(--r);grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:var(--r);grid-column:1}
```
