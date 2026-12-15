## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,20|9,19] number[20,21]integer right-parenthesis[21,22] whitespace[22,23] function[23,30|23,29] number[30,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="filter" name[2,8] value[9,32]
      value[0]: Function[9,22] name="brightness" name[9,19]
        value: Number[20,21] value=0 integer value[20,21]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Function[23,32] name="invert" name[23,29]
        value: Number[30,31] value=1 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: brightness(0) invert(1);
}

```

## prints {"mode":"minify"}: code

```
a{filter:brightness(0)invert()}
```

## prints {"mode":"copy"}: code

```
a{filter:brightness(0) invert(1)}
```
