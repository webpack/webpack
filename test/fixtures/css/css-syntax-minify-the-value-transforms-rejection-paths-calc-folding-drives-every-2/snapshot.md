## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] ident[18,23] right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="steps" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[18,23] value="start"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), start);
}

```

## prints {"mode":"minify"}: code

```
a{x:step-start}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1),start)}
```
