## tokenizes: tokens

```
dimension[0,5|0,3|3,5]number end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
error[5,5]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Dimension[0,5] name="EM" value=1.5 name[3,5] value[0,3]
```

## prints {"mode":"copy"}: code

```
1.5EM
```
