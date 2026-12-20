## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer right-curly-bracket[5,6] comment[6,13|8,11|6,8]/* end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="x"
    declarations: Declaration[2,5] name="a" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
```

## prints {"mode":"beautify"}: code

```
x {
  a: 1;
} /* c */

```

## prints {"mode":"minify"}: code

```
x{a:1}
```

## prints {"mode":"copy"}: code

```
x{a:1}/* c */
```
