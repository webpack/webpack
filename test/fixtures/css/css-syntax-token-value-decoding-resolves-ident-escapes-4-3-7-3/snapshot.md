## tokenizes: tokens

```
ident[0,4] end=4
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
Ident[0,4] value="a\\b"
```

## prints {"mode":"copy"}: code

```
a\\b
```
