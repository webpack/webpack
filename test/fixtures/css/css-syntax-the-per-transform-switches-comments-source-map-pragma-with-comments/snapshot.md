## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] comment[6,35|8,33|6,8]/* end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
} /*# sourceMappingURL=x.map */

```

## prints {"mode":"minify"}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
a{b:c}/*# sourceMappingURL=x.map */
```

## prints {"mode":"minify","transforms":{"comments":true}}: code

```
a{b:c}/*# sourceMappingURL=x.map */
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepNone"}},"check":{"fixture":"check"}}: check

```
{"keepNone":[[["# sourceMappingURL=x.map ",1,6],false]]}
```

## prints {"mode":"minify","transforms":{}}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":"some"}}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":false}}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"nothing-matches"}}}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepNone"}},"check":{"fixture":"check"}}: code

```
a{b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}/*# sourceMappingURL=x.map */
```
