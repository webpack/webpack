## tokenizes: tokens

```
ident[0,4] colon[4,5] whitespace[5,6] function[6,11|6,10] number[11,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,22]number right-parenthesis[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
```

## parses: errors

```
error[23,23]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
fill: rgba(255,0,0,0.5)
```
