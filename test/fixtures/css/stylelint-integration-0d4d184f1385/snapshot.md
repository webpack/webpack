## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] comment[8,36|10,34|8,10]/* end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,7] block[5,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
} /* stylelint-disable-line */

```

## prints {"mode":"copy"}: code

```
.foo {} /* stylelint-disable-line */
```
