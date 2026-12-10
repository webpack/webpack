## tokenizes: tokens

```
name[0,3] if[4,11]="if" error[4,11]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,11]:unexpected-keyword
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected keyword 'if' (2:0)
```
