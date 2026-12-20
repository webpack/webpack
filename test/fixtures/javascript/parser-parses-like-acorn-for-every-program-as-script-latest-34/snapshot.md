## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] num[5,6] ,[6,7] {[8,9] name[10,11] }[12,13] ,[13,14] [[15,16] name[16,17] ][17,18] ,[18,19] ...[20,23] name[23,24] )[24,25] =>[26,28] num[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ArrowFunctionExpression[0,30] expression
      params[0]: AssignmentPattern[1,6]
        left: Identifier[1,2] name="a"
        right: Literal[5,6] value=1 raw="1"
      params[1]: ObjectPattern[8,13]
        properties: Property[10,11] shorthand kind="init"
          key: Identifier[10,11] name="b"
          value: Identifier[10,11] name="b"
      params[2]: ArrayPattern[15,18]
        elements: Identifier[16,17] name="c"
      params[3]: RestElement[20,24]
        argument: Identifier[23,24] name="d"
      body: Literal[29,30] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(a = 1, { b }, [c], ...d) => 0;
```

## prints {"mode":"minify"}: code

```
(a=1,{b},[c],...d)=>0;
```

## prints {"mode":"copy"}: code

```
(a = 1, { b }, [c], ...d) => 0
```
