## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] comment[5,38|7,36|5,7]/* end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
/* stylelint-disable-next-line */

```

## prints {"mode":"copy"}: code

```
a {}
/* stylelint-disable-next-line */
```
