## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] percentage[27,30|27,29]integer right-parenthesis[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform" name[2,11] value[12,32]
      value: Function[12,32] name="translate" name[12,21]
        value: Function[22,31] name="calc" name[22,26]
          value: Percentage[27,30] value=-4 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(-4%));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(-4%)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(-4%))}
```
