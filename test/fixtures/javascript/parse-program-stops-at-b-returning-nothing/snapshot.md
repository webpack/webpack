## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] }[4,5] end=5
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,5]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template literal (1:5)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[5,5]:unterminated-template
```
