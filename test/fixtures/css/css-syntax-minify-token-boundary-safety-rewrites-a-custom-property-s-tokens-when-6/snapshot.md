## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] dimension[10,13|10,11|11,13]integer comma[13,14] dimension[14,23|14,20|20,23]number right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="--x" name[2,5] value[6,24]
      value: Function[6,24] name="max" name[6,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Dimension[14,23] name="rem" value=0.0625 name[20,23] value[14,20]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: max(1px, 0.0625rem);
}

```

## prints {"mode":"minify"}: code

```
a{--x:max(1px,0.0625rem)}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:max(1px,.0625rem)}
```

## prints {"mode":"copy"}: code

```
a{--x:max(1px,0.0625rem)}
```
