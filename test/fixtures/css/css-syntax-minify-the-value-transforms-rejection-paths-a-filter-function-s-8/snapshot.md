## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,16|9,15] number[16,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="filter" name[2,8] value[9,18]
      value: Function[9,18] name="invert" name[9,15]
        value: Number[16,17] value=1 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: invert(1);
}

```

## prints {"mode":"minify"}: code

```
a{filter:invert()}
```

## prints {"mode":"copy"}: code

```
a{filter:invert(1)}
```
