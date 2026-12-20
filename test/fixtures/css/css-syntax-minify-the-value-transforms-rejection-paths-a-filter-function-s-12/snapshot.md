## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,19|9,18] number[19,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="filter" name[2,8] value[9,21]
      value: Function[9,21] name="grayscale" name[9,18]
        value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: grayscale(0);
}

```

## prints {"mode":"minify"}: code

```
a{filter:grayscale(0)}
```

## prints {"mode":"copy"}: code

```
a{filter:grayscale(0)}
```
