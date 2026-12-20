## tokenizes: tokens

```
string[0,4|1,3] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,4] value="ab" value[1,3]
```

## prints {"mode":"copy"}: code

```
"ab"
```
