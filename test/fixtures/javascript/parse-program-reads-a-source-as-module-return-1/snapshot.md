## tokenizes: tokens

```
return[0,6] num[7,8] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,6]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:0)
```

## parses {"entry":"parseProgram","options":{"sourceType":"module"}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"sourceType":"module"}}: errors

```
error[0,6]:illegal-return
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[0,6]:illegal-return
```
