## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* comment[9,22|11,20|9,11]/* comment[22,38|24,36|22,24]/* ident[38,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] ident[42,43] right-curly-bracket[43,44] comment[44,73|46,71|44,46]/* end=73
```

## parses: tree

```
Stylesheet[38,73]
  rules: QualifiedRule[38,44] block[39,44]
    prelude: Ident[38,39] value="a"
    declarations: Declaration[40,43] name="b" name[40,41] value[42,43]
      value: Ident[42,43] value="c"
```

## prints {"mode":"beautify"}: code

```
/*inert*/ /*! banner */ /* @license L */
a {
  b: c;
} /*# sourceMappingURL=x.map */

```

## prints {"mode":"minify"}: code

```
/*! banner *//* @license L */a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":true}}: code

```
/*inert*//*! banner *//* @license L */a{b:c}/*# sourceMappingURL=x.map */
```

## prints {"mode":"minify","transforms":{"comments":"all"}}: code

```
/*inert*//*! banner *//* @license L */a{b:c}/*# sourceMappingURL=x.map */
```

## prints {"mode":"minify","transforms":{"comments":false}}: code

```
a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":"banner"}}: code

```
/*! banner */a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"inert"}}}: code

```
/*inert*/a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepLicense"}},"check":{"fixture":"check"}}: code

```
/* @license L */a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":{"fixture":"keepLicense"}},"check":{"fixture":"check"}}: check

```
{"keepLicense":[[["inert",1,0],false],[["! banner ",1,9],false],[[" @license L ",1,22],true],[["# sourceMappingURL=x.map ",1,44],false]]}
```

## prints {"mode":"minify","transforms":{}}: code

```
/*! banner *//* @license L */a{b:c}
```

## prints {"mode":"minify","transforms":{"comments":"some"}}: code

```
/*! banner *//* @license L */a{b:c}
```

## prints {"mode":"copy"}: code

```
/*inert*//*! banner *//* @license L */a{b:c}/*# sourceMappingURL=x.map */
```
