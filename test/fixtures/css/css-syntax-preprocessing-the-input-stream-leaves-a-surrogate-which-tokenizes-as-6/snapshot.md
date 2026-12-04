## tokenizes: tokens

```
hash[0,4|1,4]# end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: tree

```
Hash[0,4] value="a\ud800b" id name[1,4]
```

## parses {"entry":"parseAListOfComponentValues","fields":["value","name"]}: fields

```
Hash[0,4] value="a\ud800b" name=""
```
