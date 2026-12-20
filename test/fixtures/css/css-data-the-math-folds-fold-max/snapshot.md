## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] dimension[12,15|12,13|13,15]integer comma[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="width" name[2,7] value[8,20]
      value: Function[8,20] name="max" name[8,11]
        value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
        value[1]: Comma[15,16] value=","
        value[2]: Dimension[16,19] name="px" value=2 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  width: max(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{width:2px}
```

## prints {"mode":"copy"}: code

```
a{width:max(1px,2px)}
```
