## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] dimension[8,11|8,9|9,11]integer end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="--x" name[2,5] value[6,11]
      value: Function[6,11] name="f" name[6,7]
        value: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(1px);
}

```

## prints {"mode":"minify"}: code

```
a{--x:f(1px
```

## prints {"mode":"copy"}: code

```
a{--x:f(1px
```
