## tokenizes: tokens

```
dimension[0,3|0,1|1,3]integer end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Dimension[0,3] name="-a" value=0 integer name[1,3] value[0,1]
```

## prints {"mode":"copy"}: code

```
0-a
```
