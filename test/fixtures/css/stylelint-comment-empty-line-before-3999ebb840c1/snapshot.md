## tokenizes: tokens

```
comment[0,14|2,12|0,2]/* whitespace[14,16] comment[16,30|18,28|16,18]/* end=30
```

## parses: tree

```
Stylesheet[14,30]
```

## prints {"mode":"copy"}: code

```
"/** comment */\r\n/** comment */"
```

## prints {"mode":"beautify"}: code

```
/** comment */
/** comment */

```
