## tokenizes: tokens

```
dimension[0,6|0,2|2,6]integer end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
Dimension[0,6] name="�red" value=12 integer name[2,6] value[0,2]
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: tree

```
Dimension[0,6] name="�red" value=12 integer name[2,6] value[0,2]
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: fields

```
Dimension[0,6] value=12 name="�red"
```
