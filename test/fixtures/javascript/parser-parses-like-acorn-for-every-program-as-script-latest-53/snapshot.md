## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] num[9,10] }[11,12] .[13,14] name[15,16] ;[16,17] name[18,19] =[20,21] [[22,23] num[24,25] ,[25,26] ,[27,28] num[29,30] ,[30,31] ...[32,35] name[35,36] ][37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,16]
        object: ObjectExpression[4,12]
          properties: Property[6,10] kind="init"
            key: Identifier[6,7] name="a"
            value: Literal[9,10] value=1 raw="1"
        property: Identifier[15,16] name="a"
  body[1]: ExpressionStatement[18,39]
    expression: AssignmentExpression[18,38] operator="="
      left: Identifier[18,19] name="x"
      right: ArrayExpression[22,38]
        elements[0]: Literal[24,25] value=1 raw="1"
        elements[1]: null
        elements[2]: Literal[29,30] value=2 raw="2"
        elements[3]: SpreadElement[32,36]
          argument: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
x = { a: 1 }.a;
x = [1, , 2, ...a];
```

## prints {"mode":"minify"}: code

```
x={a:1}.a;x=[1,,2,...a];
```

## prints {"mode":"copy"}: code

```
x = { a: 1 } . a; x = [ 1, , 2, ...a ];
```
