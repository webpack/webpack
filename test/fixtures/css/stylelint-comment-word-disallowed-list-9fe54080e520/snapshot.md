## tokenizes: tokens

```
comment[0,15|2,13|0,2]/* end=15
```

## parses: tree

```
Stylesheet[15,15]
```

## prints {"mode":"beautify"}: code

```
/*! bad-word */

```

## prints {"mode":"minify"}: code

```
/*! bad-word */
```

## prints {"mode":"copy"}: code

```
/*! bad-word */
```
