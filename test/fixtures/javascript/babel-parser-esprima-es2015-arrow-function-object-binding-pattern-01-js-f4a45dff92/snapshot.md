## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ,[3,4] name[4,5] =[5,6] name[6,7] ,[7,8] name[8,9] :[9,10] name[10,11] ,[11,12] [[12,13] name[13,14] ][14,15] :[15,16] [[16,17] name[17,18] ][18,19] }[19,20] )[20,21] =>[21,23] num[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ArrowFunctionExpression[0,24] expression
      params: ObjectPattern[1,20]
        properties[0]: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: Identifier[2,3] name="a"
        properties[1]: Property[4,7] shorthand kind="init"
          key: Identifier[4,5] name="b"
          value: AssignmentPattern[4,7]
            left: Identifier[4,5] name="b"
            right: Identifier[6,7] name="b"
        properties[2]: Property[8,11] kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[10,11] name="c"
        properties[3]: Property[12,19] computed kind="init"
          key: Identifier[13,14] name="a"
          value: ArrayPattern[16,19]
            elements: Identifier[17,18] name="d"
      body: Literal[23,24] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ a, b = b, a: c, [a]: [d] }) => 0;
```

## prints {"mode":"minify"}: code

```
({a,b=b,a:c,[a]:[d]})=>0;
```

## prints {"mode":"copy"}: code

```
({a,b=b,a:c,[a]:[d]})=>0;

```
