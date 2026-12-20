## tokenizes: tokens

```
ident[0,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,6] value="abc"
```

## prints {"mode":"copy"}: code

```
a\62 c
```
