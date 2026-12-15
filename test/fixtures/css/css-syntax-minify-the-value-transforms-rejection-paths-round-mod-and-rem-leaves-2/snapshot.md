## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,11|8,10]integer comma[11,12] percentage[12,15|12,14]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="x" name[2,3] value[4,16]
      value: Function[4,16] name="mod" name[4,7]
        value[0]: Percentage[8,11] value=50 integer value[8,10]
        value[1]: Comma[11,12] value=","
        value[2]: Percentage[12,15] value=20 integer value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  x: mod(50%, 20%);
}

```

## prints {"mode":"minify"}: code

```
a{x:mod(50%,20%)}
```

## prints {"mode":"copy"}: code

```
a{x:mod(50%,20%)}
```
