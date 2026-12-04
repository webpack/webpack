## tokenizes: tokens

```
ident[0,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Ident[0,3] value="a�b"
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: tree

```
Ident[0,3] value="a�b"
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: fields

```
Ident[0,3] value="a�b" name=""
```
