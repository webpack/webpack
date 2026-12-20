## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,19|9,18] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="filter" name[2,8] value[9,28]
      value: Function[9,28] name="grayscale" name[9,18]
        value: Function[19,27] name="var" name[19,22]
          value: Ident[23,26] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  filter: grayscale(var(--x));
}

```

## prints {"mode":"minify"}: code

```
a{filter:grayscale(var(--x))}
```

## prints {"mode":"copy"}: code

```
a{filter:grayscale(var(--x))}
```
