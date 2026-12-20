## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] function[10,15|10,14] number[15,16]integer right-parenthesis[16,17] right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="steps" name[4,9]
        value: Function[10,17] name="calc" name[10,14]
          value: Number[15,16] value=1 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: steps(calc(1));
}

```

## prints {"mode":"minify"}: code

```
a{x:steps(1)}
```

## prints {"mode":"copy"}: code

```
a{x:steps(calc(1))}
```
