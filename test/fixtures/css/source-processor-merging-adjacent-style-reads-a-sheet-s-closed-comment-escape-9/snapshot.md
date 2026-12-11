## tokenizes: tokens

```
error[1,2]:eof-in-escape ident[0,2] end=2
```

## parses: tree

```
Stylesheet[0,2]
```

## parses: errors

```
error[1,2]:eof-in-escape error[2,2]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,2] value="a�"
```

## parses {"entry":"parseAComponentValue"}: errors

```
error[1,2]:eof-in-escape
```

## prints {"mode":"copy"}: code

```
a\
```
