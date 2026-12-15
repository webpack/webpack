## tokenizes: tokens

```
error[5,5]:eof-in-comment comment[0,5|2,5|0,2]/* end=5
```

## parses: tree

```
Stylesheet[5,5]
```

## parses: errors

```
error[5,5]:eof-in-comment
```

## prints {"mode":"copy"}: code

```
/* d

```

## prints {"mode":"beautify"}: code

```
/* d
*/

```
