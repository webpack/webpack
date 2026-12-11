## tokenizes: tokens

```
error[5,5]:eof-in-string string[0,5|1,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
error[5,5]:eof-in-string error[5,5]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
String[0,5] value="ab\"" value[1,5]
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
error[5,5]:eof-in-string
```

## prints {"mode":"copy"}: code

```
"ab\"
```
