## tokenizes: tokens

```
ident[0,1] colon[1,2] number[2,3]integer semicolon[3,4] ident[4,5] colon[5,6] number[6,7]integer end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## parses {"entry":"parseABlocksContents"}: tree

```
Declaration[0,3] name="x" name[0,1] value[2,3]
  value: Number[2,3] value=1 integer value[2,3]
Declaration[4,7] name="y" name[4,5] value[6,7]
  value: Number[6,7] value=2 integer value[6,7]
```

## prints {"mode":"copy"}: code

```
x:1;y:2
```
