## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer comma[19,20] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="transform" name[2,11] value[12,22]
      value: Function[12,22] name="scale" name[12,17]
        value[0]: Number[18,19] value=2 integer value[18,19]
        value[1]: Comma[19,20] value=","
        value[2]: Number[20,21] value=3 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(2,3)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(2,3)}
```
