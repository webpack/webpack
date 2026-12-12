## tokenizes: tokens

```
function[0,28|0,27] ident[28,29] right-parenthesis[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
```

## parses: errors

```
error[30,30]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Function[0,30] name="urm" name[0,27]
  value: Ident[28,29] value="a"
```

## prints {"mode":"copy"}: code

```
"\\000075\r\n\\000072\r\n\\00006d\r\n(a)"
```
