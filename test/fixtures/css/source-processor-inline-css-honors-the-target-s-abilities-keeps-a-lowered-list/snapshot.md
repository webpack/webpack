## tokenizes: tokens

```
ident[0,10] colon[10,11] whitespace[11,12] function[12,16|12,15] number[16,19]integer whitespace[19,20] percentage[20,22|20,21]integer whitespace[22,23] percentage[23,25|23,24]integer right-parenthesis[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
```

## parses: errors

```
error[26,26]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
background: hwb(194 0% 0%)
```
