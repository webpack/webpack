## tokenizes: tokens

```
error[3,3]:eof-in-string string[0,3|1,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-string error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,3] value="ab" value[1,3]
```

## parses {"entry":"parseAComponentValue"}: errors

```
error[3,3]:eof-in-string
```

## prints {"mode":"copy"}: code

```
"ab
```
