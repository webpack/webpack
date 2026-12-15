## tokenizes: tokens

```
error[9,9]:eof-in-comment comment[0,9|2,9|0,2]/* end=9
```

## parses: tree

```
Stylesheet[9,9]
```

## parses: errors

```
error[9,9]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
/*! kept
*/

```

## prints {"mode":"minify"}: code

```
/*! kept

```

## prints {"mode":"copy"}: code

```
/*! kept

```
