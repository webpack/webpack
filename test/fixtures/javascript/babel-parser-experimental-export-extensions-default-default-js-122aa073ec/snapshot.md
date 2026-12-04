## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] string[20,25|21,24]="bar" ;[25,26] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
