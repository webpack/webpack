## tokenizes: tokens

```
name[0,1] ;[1,2] error[2,4]:unterminated-comment end=2
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,2]:unterminated-comment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated comment (1:2)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[2,2]:unterminated-comment
```
