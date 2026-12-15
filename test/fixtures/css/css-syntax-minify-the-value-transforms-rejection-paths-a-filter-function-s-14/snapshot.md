## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,19|9,18] percentage[19,22|19,21]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="filter" name[2,8] value[9,23]
      value: Function[9,23] name="grayscale" name[9,18]
        value: Percentage[19,22] value=50 integer value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: grayscale(50%);
}

```

## prints {"mode":"minify"}: code

```
a{filter:grayscale(50%)}
```

## prints {"mode":"copy"}: code

```
a{filter:grayscale(50%)}
```
