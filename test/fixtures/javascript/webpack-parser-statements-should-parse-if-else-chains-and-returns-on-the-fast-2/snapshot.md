## tokenizes: tokens

```
return[0,6] num[7,8] ;[8,9] end=9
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

## parses {"entry":"parseProgram","options":{"sourceType":"auto","allowReturnOutsideFunction":true}}: tree

```
Program[0,9] sourceType="script"
  body: ReturnStatement[0,9]
    argument: Literal[7,8] value=1 raw="1"
```
