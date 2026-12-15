## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] comment[8,85|10,83|8,10]/* end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
a,
a {
} /* stylelint-disable-line declaration-no-important, no-duplicate-selectors */

```

## prints {"mode":"copy"}: code

```
a, a {} /* stylelint-disable-line declaration-no-important, no-duplicate-selectors */
```
