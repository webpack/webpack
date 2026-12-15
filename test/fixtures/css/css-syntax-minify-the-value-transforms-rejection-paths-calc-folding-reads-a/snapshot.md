## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] ident[18,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="x" name[2,3] value[4,32]
      value: Function[4,32] name="steps" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[18,31] value="jump-sideways"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), jump-sideways);
}

```

## prints {"mode":"minify"}: code

```
a{x:steps(calc(1),jump-sideways)}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1),jump-sideways)}
```
