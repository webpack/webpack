## tokenizes: tokens

```
right-curly-bracket[0,1] whitespace[1,2] end=2
```

## parses: tree

```
Stylesheet[0,2]
```

## parses: errors

```
warning[0,1]:unexpected-right-curly-bracket error[2,2]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
}

```
