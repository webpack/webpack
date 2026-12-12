## tokenizes: tokens

```
ident[0,3] colon[3,4] left-parenthesis[4,5] number[5,6]integer comma[6,7] whitespace[7,8] number[8,9]integer end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## prints {"as":"block-contents","mode":"minify"}: code

```
--x:(1,2
```

## prints {"mode":"copy"}: code

```
--x:(1, 2
```
