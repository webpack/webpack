## tokenizes: tokens

```
ident[0,1] colon[1,2] number[2,3]integer whitespace[3,4] dimension[4,7|4,5|5,7]integer end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,7] name="p" name[0,1] value[2,7]
  value[0]: Number[2,3] value=1 integer value[2,3]
  value[1]: Whitespace[3,4] value=" "
  value[2]: Dimension[4,7] name="px" value=2 integer name[5,7] value[4,5]
```

## prints {"mode":"copy"}: code

```
p:1 2px
```
