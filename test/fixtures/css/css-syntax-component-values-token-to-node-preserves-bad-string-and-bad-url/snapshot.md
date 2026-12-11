## tokenizes: tokens

```
warning[2,3]:newline-in-string bad-string[0,2|1,2] whitespace[2,3] ident[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
warning[2,3]:newline-in-string error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
BadString[0,2] value="\"a" value[1,2]
Whitespace[2,3] value="\n"
Ident[3,4] value="b"
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
warning[2,3]:newline-in-string
```

## prints {"mode":"copy"}: code

```
"a
b
```
