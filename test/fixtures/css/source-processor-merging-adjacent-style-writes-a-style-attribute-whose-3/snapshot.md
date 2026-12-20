## tokenizes: tokens

```
semicolon[0,1] end=1
```

## parses: tree

```
Stylesheet[0,1]
```

## parses: errors

```
error[1,1]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Semicolon[0,1] value=";"
```

## prints {"mode":"copy"}: code

```
;
```
