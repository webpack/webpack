## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,20|9,19] function[20,25|20,24] number[25,26]integer delim[26,27] number[27,28]integer right-parenthesis[28,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="filter" name[2,8] value[9,30]
      value: Function[9,30] name="brightness" name[9,19]
        value: Function[20,29] name="calc" name[20,24]
          value[0]: Number[25,26] value=1 integer value[25,26]
          value[1]: Delim[26,27] value="/"
          value[2]: Number[27,28] value=2 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: brightness(calc(1/2));
}

```

## prints {"mode":"minify"}: code

```
a{filter:brightness(.5)}
```

## prints {"mode":"copy"}: code

```
a{filter:brightness(calc(1/2))}
```
