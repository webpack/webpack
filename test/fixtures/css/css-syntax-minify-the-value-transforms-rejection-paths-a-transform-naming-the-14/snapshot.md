## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,22|12,21] percentage[22,24|22,23]integer comma[24,25] percentage[25,30|25,29]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="transform" name[2,11] value[12,31]
      value: Function[12,31] name="translate" name[12,21]
        value[0]: Percentage[22,24] value=0 integer value[22,23]
        value[1]: Comma[24,25] value=","
        value[2]: Percentage[25,30] value=-100 integer value[25,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(0%, -100%);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translateY(-100%)}
```

## prints {"mode":"copy"}: code

```
a{transform:translate(0%,-100%)}
```
