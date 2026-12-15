## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* error[25,25]:eof-in-comment comment[11,25|13,25|11,13]/* end=25
```

## parses: tree

```
Stylesheet[25,25]
```

## parses: errors

```
error[25,25]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
/*! kept */ /* unfinished
*/

```

## prints {"mode":"minify"}: code

```
/*! kept */
```

## prints {"mode":"copy"}: code

```
/*! kept *//* unfinished

```
