## tokenizes: tokens

```
return[0,6] name[7,8] ;[8,9] end=10
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,6]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (1:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"parse":{"bare_returns":true},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["y"]}]}}: code

```
return y;
```

## prints {"mode":"minify","compress":false,"mangle":false,"parse":{"bare_returns":true},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["y"]}]}}: visits

```
Identifier[7,8] !setName
```
