## tokenizes: tokens

```
return[0,6] ;[6,7] end=7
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

## parses {"options":{"sourceType":"script","allowReturnOutsideFunction":true}}: tree

```
Program[0,7] sourceType="script"
  body: ReturnStatement[0,7]
```
