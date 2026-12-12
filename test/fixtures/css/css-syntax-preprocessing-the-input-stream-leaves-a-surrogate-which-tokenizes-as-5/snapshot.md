## tokenizes: tokens

```
ident[0,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Ident[0,3] value="a\ud800b"
```

## prints {"mode":"copy"}: code

```
"a\ud800b"
```
