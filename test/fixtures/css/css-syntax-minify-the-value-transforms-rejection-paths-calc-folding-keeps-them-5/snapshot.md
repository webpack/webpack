## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] ident[18,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="x" name[2,3] value[4,28]
      value: Function[4,28] name="STEPS" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[18,27] value="JUMP-NONE"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), jump-none);
}

```

## prints {"mode":"minify"}: code

```
a{x:steps(calc(1),jump-none)}
```

## prints {"mode":"copy"}: code

```
a{x:STEPS(calc(1),JUMP-NONE)}
```
