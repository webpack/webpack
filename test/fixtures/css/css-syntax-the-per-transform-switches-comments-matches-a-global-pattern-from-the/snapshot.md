## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] comment[6,12|8,10|6,8]/* ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] comment[18,24|20,22|18,20]/* end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[12,18] block[13,18]
    prelude: Ident[12,13] value="d"
    declarations: Declaration[14,17] name="e" name[14,15] value[16,17]
      value: Ident[16,17] value="f"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
} /*k1*/
d {
  e: f;
} /*k2*/

```

## prints {"mode":"minify"}: code

```
a{b:c}d{e:f}
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"k\\d","flags":"g"}}}: code

```
a{b:c}/*k1*/d{e:f}/*k2*/
```

## prints {"mode":"copy"}: code

```
a{b:c}/*k1*/d{e:f}/*k2*/
```
