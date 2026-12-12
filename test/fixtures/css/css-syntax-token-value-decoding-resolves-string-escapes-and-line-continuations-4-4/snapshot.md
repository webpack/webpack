## tokenizes: tokens

```
string[0,7|1,6] end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
String[0,7] value="ab" value[1,6]
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,7] value="ab" value[1,6]
```

## prints {"mode":"copy"}: code

```
"\"a\\\r\nb\""
```
