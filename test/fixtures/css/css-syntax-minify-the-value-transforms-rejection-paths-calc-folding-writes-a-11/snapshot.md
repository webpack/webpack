## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] function[22,27|22,26] number[27,29]integer right-parenthesis[29,30] right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transform" name[2,11] value[12,31]
      value: Function[12,31] name="translate" name[12,21]
        value: Function[22,30] name="calc" name[22,26]
          value: Number[27,29] value=0 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(calc(-0));
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(calc(0))}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(calc(-0))}
```
