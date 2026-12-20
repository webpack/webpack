## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] right-square-bracket[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
SimpleBlock[0,3] value="["
  value: Ident[1,2] value="a"
```

## prints {"mode":"copy"}: code

```
[a]
```
