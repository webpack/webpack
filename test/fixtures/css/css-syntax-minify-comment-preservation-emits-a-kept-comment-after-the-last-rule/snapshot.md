## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] comment[12,22|14,20|12,14]/* end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
} /*! end */

```

## prints {"mode":"minify"}: code

```
a{color:red}/*! end */
```

## prints {"mode":"copy"}: code

```
a{color:red}/*! end */
```
