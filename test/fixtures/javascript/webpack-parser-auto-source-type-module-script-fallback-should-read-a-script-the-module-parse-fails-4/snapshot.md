## tokenizes: tokens

```
comment[0,10|2,8|0,2]/* var[11,14] name[15,20] =[21,22] num[23,24] ;[24,25] comment[26,38|30,38|26,30]<!-- var[39,42] name[43,49] =[50,51] num[52,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="script"
  body[0]: VariableDeclaration[11,25] kind="var"
    declarations: VariableDeclarator[15,24]
      id: Identifier[15,20] name="first"
      init: Literal[23,24] value=1 raw="1"
  body[1]: VariableDeclaration[39,54] kind="var"
    declarations: VariableDeclarator[43,53]
      id: Identifier[43,49] name="second"
      init: Literal[52,53] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:26)
```

## parses {"options":{"sourceType":"auto"}}: tree

```
undefined
```

## parses {"options":{"sourceType":"auto"}}: errors

```
error[26,27]:unexpected-token
```
