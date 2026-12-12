## tokenizes: tokens

```
ident[0,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,9] value="�a"
```

## prints {"mode":"copy"}: code

```
\110000 a
```
