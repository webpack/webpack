## tokenizes: tokens

```
name[0,1] !/~[2,3] end=4
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[2,3]:unexpected-token
```
