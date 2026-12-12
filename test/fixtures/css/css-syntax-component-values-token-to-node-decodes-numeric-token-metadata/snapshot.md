## tokenizes: tokens

```
number[0,4]number end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Number[0,4] value=1.5 value[0,4]
```

## prints {"mode":"copy"}: code

```
+1.5
```
