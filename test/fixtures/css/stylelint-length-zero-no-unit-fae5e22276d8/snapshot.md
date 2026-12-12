## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] function[9,13|9,12] dimension[13,17|13,15|15,17]integer comma[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] comma[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] right-parenthesis[34,35] whitespace[35,36] number[36,37]integer end=37
```

## parses: tree

```
Stylesheet[0,37]
```

## parses: errors

```
error[37,37]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
padding: max(10px, var(--foo, 0px)) 0
```
