## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* ident[5,6] comment[6,11|8,9|6,8]/* whitespace[11,12] ident[12,13] end=13
```

## parses: tree

```
Stylesheet[5,13]
```

## parses: errors

```
error[13,13]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
/*1*/a/*2*/ b
```

## prints {"mode":"beautify"}: code

```
/*1*/
/*2*/

```
