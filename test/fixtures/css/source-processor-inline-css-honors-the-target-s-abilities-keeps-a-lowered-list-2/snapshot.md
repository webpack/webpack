## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,12|9,11] semicolon[12,13] whitespace[13,14] ident[14,24] colon[24,25] whitespace[25,26] function[26,30|26,29] number[30,33]integer whitespace[33,34] percentage[34,36|34,35]integer whitespace[36,37] percentage[37,39|37,38]integer right-parenthesis[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
```

## parses: errors

```
error[40,40]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
content:'\''; background: hwb(194 0% 0%)
```
