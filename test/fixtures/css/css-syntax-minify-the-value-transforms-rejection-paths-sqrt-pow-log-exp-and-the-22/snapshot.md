## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] number[10,11]integer comma[11,12] number[12,13]integer right-parenthesis[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="x" name[2,3] value[4,14]
      value: Function[4,14] name="atan2" name[4,9]
        value[0]: Number[10,11] value=1 integer value[10,11]
        value[1]: Comma[11,12] value=","
        value[2]: Number[12,13] value=2 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  x: atan2(1, 2);
}

```

## prints {"mode":"minify"}: code

```
a{x:atan2(1,2)}
```

## prints {"mode":"copy"}: code

```
a{x:atan2(1,2)}
```
