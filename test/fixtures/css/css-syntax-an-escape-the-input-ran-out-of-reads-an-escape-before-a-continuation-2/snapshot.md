## tokenizes: tokens

```
string[0,8|1,7] end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
String[0,8] value="a\\b" value[1,7]
```

## prints {"mode":"copy"}: code

```
"a\\\
b"
```
