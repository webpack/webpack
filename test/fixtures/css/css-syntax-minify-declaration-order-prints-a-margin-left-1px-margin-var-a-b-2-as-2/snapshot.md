## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,19] colon[19,20] dimension[20,23|20,21|21,23]integer semicolon[23,24] ident[24,30] colon[30,31] function[31,35|31,34] ident[35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--b" name[2,5] value[6,7]
      value: Number[6,7] value=2 integer value[6,7]
    declarations[1]: Declaration[8,23] name="margin-left" name[8,19] value[20,23]
      value: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
    declarations[2]: Declaration[24,39] name="margin" name[24,30] value[31,39]
      value: Function[31,39] name="var" name[31,34]
        value: Ident[35,38] value="--a"
```

## prints {"mode":"beautify"}: code

```
a {
  --b: 2;
  margin-left: 1px;
  margin: var(--a);
}

```

## prints {"mode":"minify"}: code

```
a{--b:2;margin-left:1px;margin:var(--a)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{--b:2;margin:var(--a)}
```

## prints {"mode":"copy"}: code

```
a{--b:2;margin-left:1px;margin:var(--a)}
```
