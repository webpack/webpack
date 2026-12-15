## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] comma[17,18] comment[18,23|20,21|18,20]/* ident[23,32] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="x" name[2,3] value[4,33]
      value: Function[4,33] name="steps" name[4,9]
        value[0]: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
        value[1]: Comma[17,18] value=","
        value[2]: Ident[23,32] value="jump-none"
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1), /*c*/ jump-none);
}

```

## prints {"mode":"minify"}: code

```
a{x:steps(calc(1),jump-none)}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1),/*c*/jump-none)}
```
