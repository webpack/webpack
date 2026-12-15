## tokenizes: tokens

```
at-keyword[0,4|1,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: AtRule[0,4] name="a\ud800b" name[1,4]
```

## parses {"entry":"parseAListOfComponentValues"}: tree

```
AtKeyword[0,4] value="a\ud800b" name[1,4]
```

## prints {"mode":"beautify"}: code

```
"@a\ud800b;\n"
```

## prints {"mode":"copy"}: code

```
"@a\ud800b"
```

## prints {"mode":"minify"}: code

```
"@a\ud800b;"
```
