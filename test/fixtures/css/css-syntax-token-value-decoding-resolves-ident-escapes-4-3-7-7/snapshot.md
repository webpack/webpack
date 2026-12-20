## tokenizes: tokens

```
ident[0,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,8] value="😀a"
```

## prints {"mode":"copy"}: code

```
\1F600 a
```
