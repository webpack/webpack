## tokenizes: tokens

```
error[4,4]:eof-in-string string[0,4|1,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-string error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
String[0,4] value="ab" value[1,4]
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
error[4,4]:eof-in-string
```

## prints {"mode":"copy"}: code

```
"ab\
```
