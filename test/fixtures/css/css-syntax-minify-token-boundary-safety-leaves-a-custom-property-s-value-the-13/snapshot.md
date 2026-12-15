## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] dimension[8,11|8,9|9,11]integer whitespace[11,12] comment[12,17|14,15|12,14]/* end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: Function[6,17] name="f" name[6,7]
        value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
        value[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(1px /*a*/);
}

```

## prints {"mode":"minify"}: code

```
a{--x:f(1px
```

## prints {"mode":"copy"}: code

```
a{--x:f(1px /*a*/
```
