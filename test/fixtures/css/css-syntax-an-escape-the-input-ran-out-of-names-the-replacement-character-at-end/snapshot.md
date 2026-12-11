## tokenizes: tokens

```
error[2,3]:eof-in-escape ident[0,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[2,3]:eof-in-escape error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Ident[0,3] value="ab�"
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
error[2,3]:eof-in-escape
```

## prints {"mode":"copy"}: code

```
ab\
```
