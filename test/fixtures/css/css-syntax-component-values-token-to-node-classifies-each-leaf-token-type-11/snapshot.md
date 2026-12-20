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

## parses {"entry":"parseAComponentValue"}: tree

```
Ident[0,3] value="foo"
```

## prints {"mode":"copy"}: code

```
foo
```
