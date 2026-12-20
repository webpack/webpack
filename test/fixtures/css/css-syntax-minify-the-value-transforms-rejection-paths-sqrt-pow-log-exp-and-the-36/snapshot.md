## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] number[10,16]number comma[16,17] number[17,23]number right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="hypot" name[4,9]
        value[0]: Number[10,16] value=1.5e+308 value[10,16]
        value[1]: Comma[16,17] value=","
        value[2]: Number[17,23] value=1.5e+308 value[17,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hypot(15e307, 15e307);
}

```

## prints {"mode":"minify"}: code

```
a{x:hypot(15e307,15e307)}
```

## prints {"mode":"copy"}: code

```
a{x:hypot(15e307,15e307)}
```
