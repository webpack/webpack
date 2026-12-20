## tokenizes: tokens

```
ident[0,1] right-curly-bracket[1,2] ident[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
warning[1,2]:unexpected-right-curly-bracket error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues","options":{}}: tree

```
Ident[0,1] value="a"
RightCurlyBracket[1,2] value="}"
Ident[2,3] value="b"
```

## parses {"entry":"parseAListOfComponentValues","options":{}}: errors

```
warning[1,2]:unexpected-right-curly-bracket
```

## prints {"mode":"copy"}: code

```
a}b
```
