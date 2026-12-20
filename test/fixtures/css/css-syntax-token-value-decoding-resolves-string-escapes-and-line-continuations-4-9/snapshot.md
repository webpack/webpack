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

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,4] value="a\"" value[1,4]
```

## parses {"entry":"parseAComponentValue"}: errors

```
error[4,4]:eof-in-string
```

## prints {"mode":"copy"}: code

```
"a\"
```
