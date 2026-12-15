## tokenizes: tokens

```
error[16,16]:eof-in-comment comment[0,16|2,16|0,2]/* end=16
```

## parses: tree

```
Stylesheet[16,16]
```

## parses: errors

```
error[16,16]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
/*! bad comment */

```

## prints {"mode":"minify"}: code

```
/*! bad comment 
```

## prints {"mode":"copy"}: code

```
/*! bad comment 
```
