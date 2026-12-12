## tokenizes: tokens

```
string[0,3|1,2] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,3] value="x" value[1,2]
```

## prints {"mode":"copy"}: code

```
"x"
```
