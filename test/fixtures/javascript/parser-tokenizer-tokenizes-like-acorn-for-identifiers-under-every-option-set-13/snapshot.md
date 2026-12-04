## tokenizes: tokens

```
if[0,7]="if" error[0,7]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,7]:invalid-escaped-reserved-word error[7,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword if (1:0)
```
