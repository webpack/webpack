## tokenizes: tokens

```
ident[0,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,7] value="�a"
```

## prints {"mode":"copy"}: code

```
\d800 a
```
