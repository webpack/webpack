## tokenizes: tokens

```
string[0,6|1,5] end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
String[0,6] value="ab" value[1,5]
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,6] value="ab" value[1,5]
```

## prints {"mode":"copy"}: code

```
"\"a\\\rb\""
```
