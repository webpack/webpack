## tokenizes: tokens

```
ident[0,1] comma[1,2] error[4,4]:eof-in-string string[2,4|3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-string error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseACommaSeparatedListOfComponentValues","options":{}}: tree

```
[0]
  Ident[0,1] value="a"
[1]
  String[2,4] value="x" value[3,4]
```

## parses {"entry":"parseACommaSeparatedListOfComponentValues","options":{}}: errors

```
error[4,4]:eof-in-string
```

## prints {"mode":"copy"}: code

```
a,"x
```
