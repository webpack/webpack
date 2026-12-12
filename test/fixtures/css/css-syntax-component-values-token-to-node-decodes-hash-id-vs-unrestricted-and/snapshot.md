## tokenizes: tokens

```
hash[0,4|1,4] end=4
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
Hash[0,4] value="123" name[1,4]
```

## prints {"mode":"copy"}: code

```
#123
```
