## tokenizes: tokens

```
error[2,2]:eof-in-string string[0,2|1,2] end=2
```

## parses: tree

```
Stylesheet[0,2]
```

## parses: errors

```
error[2,2]:eof-in-string error[2,2]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue","options":{}}: tree

```
String[0,2] value="x" value[1,2]
```

## parses {"entry":"parseAComponentValue","options":{}}: errors

```
error[2,2]:eof-in-string
```

## parses {"entry":"parseAListOfComponentValues","options":{}}: tree

```
String[0,2] value="x" value[1,2]
```

## parses {"entry":"parseAListOfComponentValues","options":{}}: errors

```
error[2,2]:eof-in-string
```

## prints {"mode":"copy"}: code

```
"x
```
