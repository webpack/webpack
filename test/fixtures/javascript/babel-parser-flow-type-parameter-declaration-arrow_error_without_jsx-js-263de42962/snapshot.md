## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] </>/<=/>=[2,3] string[3,30|4,29]="I'm not an arrow function" end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
