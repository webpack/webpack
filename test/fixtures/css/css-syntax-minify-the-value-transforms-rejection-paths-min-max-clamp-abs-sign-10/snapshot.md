## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,13|10,11|11,13]integer comma[13,14] dimension[14,17|14,15|15,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="clamp" name[4,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  x: clamp(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:clamp(1px,2px)}
```

## prints {"mode":"copy"}: code

```
a{x:clamp(1px,2px)}
```
