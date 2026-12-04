## tokenizes: tokens

```
comment[2,10|4,8|2,4]/* comment[11,19|13,17|11,13]/* end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
```

## parses: script

```
as the module
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{}}: code

```
/*! a */ /*! b */
```
