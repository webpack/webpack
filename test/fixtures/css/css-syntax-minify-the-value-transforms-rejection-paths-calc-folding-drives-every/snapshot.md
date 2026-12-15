## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] ident[18,28] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="x" name[2,3] value[4,29]
      value: Function[4,29] name="steps" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[18,28] value="jump-start"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), jump-start);
}

```

## prints {"mode":"minify"}: code

```
a{x:step-start}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1),jump-start)}
```
