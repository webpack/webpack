## tokenizes: tokens

```
at-keyword[0,7|1,7] delim[7,8] number[8,9]integer delim[9,10] error[12,12]:eof-in-comment comment[10,12|12,12|10,12]/* end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="import" name[1,7]
    prelude[0]: Delim[7,8] value="="
    prelude[1]: Number[8,9] value=0 integer value[8,9]
    prelude[2]: Delim[9,10] value="-"
```

## parses: errors

```
error[12,12]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
@import=0/**/-/**/;

```

## prints {"mode":"minify"}: code

```
@import=0/**/-;
```

## prints {"mode":"copy"}: code

```
@import=0-/*
```
