## tokenizes: tokens

```
left-parenthesis[0,1] ident[1,2] comment[2,6|4,4|2,4]/* ident[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[8,9]
    prelude: SimpleBlock[0,8] value="("
      value[0]: Ident[1,2] value="a"
      value[1]: Ident[6,7] value="a"
```

## prints {"mode":"beautify"}: code

```
(a/**/a) {
}

```

## prints {"mode":"copy"}: code

```
(a/**/a){
```
