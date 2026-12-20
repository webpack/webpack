## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
foo
bar
```
