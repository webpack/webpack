## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] name[21,22] ([22,23] name[23,29] )[29,30] ;[30,31] return[31,37] [[37,38] name[38,44] .[44,45] name[45,49] ([49,50] [[50,51] num[51,52] ][52,53] )[53,54] ,[54,55] typeof[55,61] name[62,68] ,[68,69] name[69,70] instanceof[71,81] name[82,88] ][88,89] }[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: ExportNamedDeclaration[0,90]
    declaration: FunctionDeclaration[7,90]
      id: Identifier[16,17] name="r"
      params: Identifier[18,19] name="g"
      body: BlockStatement[20,90]
        body[0]: ExpressionStatement[21,31]
          expression: CallExpression[21,30]
            callee: Identifier[21,22] name="g"
            arguments: Identifier[23,29] name="Object"
        body[1]: ReturnStatement[31,89]
          argument: ArrayExpression[37,89]
            elements[0]: CallExpression[38,54]
              callee: MemberExpression[38,49]
                object: Identifier[38,44] name="Object"
                property: Identifier[45,49] name="keys"
              arguments: ArrayExpression[50,53]
                elements: Literal[51,52] value=1 raw="1"
            elements[1]: UnaryExpression[55,68] prefix operator="typeof"
              argument: Identifier[62,68] name="Object"
            elements[2]: BinaryExpression[69,88] operator="instanceof"
              left: Identifier[69,70] name="g"
              right: Identifier[82,88] name="Object"
```

## prints {"mode":"beautify"}: code

```
export function r(g) {
  g(Object);
  return [Object.keys([1]), typeof Object, g instanceof Object];
}
```

## prints {"mode":"minify"}: code

```
export function r(g){g(Object);return[Object.keys([1]),typeof Object,g instanceof Object]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function r(e){return e(Object),[Object.keys([1]),typeof Object,e instanceof Object]}
```

## prints {"mode":"copy"}: code

```
export function r(g){g(Object);return[Object.keys([1]),typeof Object,g instanceof Object]}
```
