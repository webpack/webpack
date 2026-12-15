## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,19|9,18] percentage[19,23|19,22]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="filter" name[2,8] value[9,24]
      value: Function[9,24] name="grayscale" name[9,18]
        value: Percentage[19,23] value=100 integer value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: grayscale(100%);
}

```

## prints {"mode":"minify"}: code

```
a{filter:grayscale()}
```

## prints {"mode":"copy"}: code

```
a{filter:grayscale(100%)}
```
