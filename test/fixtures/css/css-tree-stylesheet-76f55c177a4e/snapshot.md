## tokenizes: tokens

```
error[17,17]:eof-in-comment comment[0,17|2,17|0,2]/* end=17
```

## parses: tree

```
Stylesheet[17,17]
```

## parses: errors

```
error[17,17]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
/*! bad comment **/

```

## prints {"mode":"minify"}: code

```
/*! bad comment *
```

## prints {"mode":"copy"}: code

```
/*! bad comment *
```
