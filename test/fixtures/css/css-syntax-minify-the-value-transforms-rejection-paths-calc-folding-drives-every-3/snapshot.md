## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] ident[18,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="x" name[2,3] value[4,27]
      value: Function[4,27] name="steps" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[18,26] value="jump-end"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), jump-end);
}

```

## prints {"mode":"minify"}: code

```
a{x:step-end}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1),jump-end)}
```
