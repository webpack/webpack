## tokenizes: tokens

```
return[0,6] name[7,8] ([8,9] )[9,10] end=10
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

## prints {"mode":"minify","compress":{},"mangle":{},"parse":{"bareReturns":true}}: code

```
return g();
```

## prints {"mode":"minify","compress":{},"mangle":{},"parse":{"bare_returns":true}}: code

```
return g();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
throws: 'return' outside of function
```
