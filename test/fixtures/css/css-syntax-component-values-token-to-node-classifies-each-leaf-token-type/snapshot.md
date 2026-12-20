## tokenizes: tokens

```
number[0,3]integer end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Number[0,3] value=123 integer value[0,3]
```

## parses {"entry":"parseADeclaration"}: tree

```
undefined
```

## prints {"mode":"copy"}: code

```
123
```
