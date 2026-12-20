## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,19] ident[19,20] colon[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] right-curly-bracket[24,25] whitespace[25,26] comment[26,36|28,34|26,28]/* end=36
```

## parses: tree

```
Stylesheet[10,36]
  rules: QualifiedRule[11,25] block[13,25]
    prelude[0]: Ident[11,12] value="s"
    prelude[1]: Whitespace[12,13] value=" "
    declarations: Declaration[19,24] name="p" name[19,20] value[22,23]
      value: Ident[22,23] value="v"
```

## prints {"mode":"beautify"}: code

```
/* test */
s {
  p: v;
}
/* test */

```

## prints {"mode":"minify"}: code

```
s{p:v}
```

## prints {"mode":"copy"}: code

```
/* test */
s {
    p: v
}
/* test */
```
