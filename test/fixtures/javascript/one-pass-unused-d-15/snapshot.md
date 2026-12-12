## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,27] ,[27,28] name[29,35] .[35,36] name[36,47] ,[47,48] {[49,50] name[51,56] :[56,57] name[58,59] }[60,61] )[61,62] ;[62,63] num[64,65] instanceof[66,76] name[77,82] ;[82,83] num[84,85] instanceof[86,96] name[97,101] ;[101,102] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: CallExpression[0,62]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: Identifier[22,27] name="Error"
      arguments[1]: MemberExpression[29,47]
        object: Identifier[29,35] name="Symbol"
        property: Identifier[36,47] name="hasInstance"
      arguments[2]: ObjectExpression[49,61]
        properties: Property[51,59] kind="init"
          key: Identifier[51,56] name="value"
          value: Identifier[58,59] name="h"
  body[1]: ExpressionStatement[64,83]
    expression: BinaryExpression[64,82] operator="instanceof"
      left: Literal[64,65] value=1 raw="1"
      right: Identifier[77,82] name="Error"
  body[2]: ExpressionStatement[84,102]
    expression: BinaryExpression[84,101] operator="instanceof"
      left: Literal[84,85] value=1 raw="1"
      right: Identifier[97,101] name="Date"
```

## prints {"mode":"beautify"}: code

```
Object.defineProperty(Error, Symbol.hasInstance, { value: h });
1 instanceof Error;
1 instanceof Date;
```

## prints {"mode":"minify"}: code

```
Object.defineProperty(Error,Symbol.hasInstance,{value:h});1 instanceof Error;1 instanceof Date;
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
Object.defineProperty(Error,Symbol.hasInstance,{value:h}),1 instanceof Error;
```

## prints {"mode":"copy"}: code

```
Object.defineProperty(Error, Symbol.hasInstance, { value: h });
1 instanceof Error;
1 instanceof Date;

```
