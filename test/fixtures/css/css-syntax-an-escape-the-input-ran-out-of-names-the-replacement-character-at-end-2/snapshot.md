## tokenizes: tokens

```
error[3,4]:eof-in-escape hash[0,4|1,4]# end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[3,4]:eof-in-escape error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Hash[0,4] value="ab�" id name[1,4]
```

## parses {"entry":"parseAListOfComponentValues"}: errors

```
error[3,4]:eof-in-escape
```

## prints {"mode":"copy"}: code

```
#ab\
```
