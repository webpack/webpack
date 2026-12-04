## tokenizes: tokens

```
throw[0,5] comment[6,13|8,11|6,8]/* name[14,15] ;[15,16] throw[17,22] comment[23,27|25,27|23,25]// name[28,29] ;[29,30] throw[31,36] comment[37,45|39,43|37,39]/* name[46,47] ;[47,48] throw[49,54] comment[55,62|57,60|55,57]/* comment[63,70|65,68|63,65]/* name[71,72] ;[72,73] end=73
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,5]:newline-after-throw
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal newline after throw (1:5)
```
