## tokenizes: tokens

```
ident[0,1] colon[1,2] error[4,4]:eof-in-string string[2,4|3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-string error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseABlocksContents","options":{}}: tree

```
Declaration[0,4] name="b" name[0,1] value[2,4]
  value: String[2,4] value="x" value[3,4]
```

## parses {"entry":"parseABlocksContents","options":{}}: errors

```
error[4,4]:eof-in-string
```

## parses {"entry":"parseADeclaration","options":{}}: tree

```
Declaration[0,4] name="b" name[0,1] value[2,4]
  value: String[2,4] value="x" value[3,4]
```

## parses {"entry":"parseADeclaration","options":{}}: errors

```
error[4,4]:eof-in-string
```

## prints {"mode":"copy"}: code

```
b:"x
```
