## tokenizes: tokens

```
comment[0,12|4,12|0,4]<!-- var[13,16] name[17,22] =[23,24] num[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="script"
  body: VariableDeclaration[13,27] kind="var"
    declarations: VariableDeclarator[17,26]
      id: Identifier[17,22] name="value"
      init: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"auto"}}: errors

```
error[0,1]:unexpected-token
```
