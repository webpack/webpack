## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,20|9,19] function[20,25|20,24] number[25,27]integer delim[27,28] number[28,29]integer right-parenthesis[29,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="filter" name[2,8] value[9,31]
      value: Function[9,31] name="brightness" name[9,19]
        value: Function[20,30] name="calc" name[20,24]
          value[0]: Number[25,27] value=-1 integer value[25,27]
          value[1]: Delim[27,28] value="/"
          value[2]: Number[28,29] value=2 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: brightness(calc(-1/2));
}

```

## prints {"mode":"minify"}: code

```
a{filter:brightness(calc(-.5))}
```

## prints {"mode":"copy"}: code

```
a{filter:brightness(calc(-1/2))}
```
