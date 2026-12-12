## tokenizes: tokens

```
string[0,5|1,4] end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
error[5,5]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
String[0,5] value="a\\" value[1,4]
```

## prints {"mode":"copy"}: code

```
"a\\"
```
