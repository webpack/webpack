## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,5] end=5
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
Ident[2,3] value="a"
```

## prints {"mode":"copy"}: code

```
  a  
```
