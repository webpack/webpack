## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="x" name[2,3] value[4,11]
      value: Function[4,11] name="acos" name[4,8]
        value: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  x: acos(0);
}

```

## prints {"mode":"minify"}: code

```
a{x:90deg}
```

## prints {"mode":"copy"}: code

```
a{x:acos(0)}
```
