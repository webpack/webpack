## tokenizes: tokens

```
number[0,3]number end=3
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
Number[0,3] value=1000 value[0,3]
```

## prints {"mode":"copy"}: code

```
1e3
```
