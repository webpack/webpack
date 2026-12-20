## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] number[10,11]integer comma[11,12] number[12,14]integer right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="x" name[2,3] value[4,15]
      value: Function[4,15] name="atan2" name[4,9]
        value[0]: Number[10,11] value=0 integer value[10,11]
        value[1]: Comma[11,12] value=","
        value[2]: Number[12,14] value=-1 integer value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: atan2(0, -1);
}

```

## prints {"mode":"minify"}: code

```
a{x:180deg}
```

## prints {"mode":"copy"}: code

```
a{x:atan2(0,-1)}
```
