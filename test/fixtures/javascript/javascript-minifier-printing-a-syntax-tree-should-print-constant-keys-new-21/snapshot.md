## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] return[23,29] name[30,31] ?[31,32] name[32,33] .[33,34] name[34,38] ([38,39] )[39,40] :[40,41] name[41,42] .[42,43] name[43,47] ([47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExportNamedDeclaration[0,50]
    declaration: FunctionDeclaration[7,50]
      id: Identifier[16,17] name="q"
      params[0]: Identifier[18,19] name="x"
      params[1]: Identifier[20,21] name="o"
      body: BlockStatement[22,50]
        body: ReturnStatement[23,49]
          argument: ConditionalExpression[30,49]
            test: Identifier[30,31] name="x"
            consequent: CallExpression[32,40]
              callee: MemberExpression[32,38]
                object: Identifier[32,33] name="o"
                property: Identifier[34,38] name="read"
            alternate: CallExpression[41,49]
              callee: MemberExpression[41,47]
                object: Identifier[41,42] name="o"
                property: Identifier[43,47] name="read"
```

## prints {"mode":"beautify"}: code

```
export function q(x, o) {
  return x ? o.read() : o.read();
}
```

## prints {"mode":"minify"}: code

```
export function q(x,o){return x?o.read():o.read()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{},"module":true}: code

```
export function q(o,r){return o,r.read()}
```

## prints {"mode":"copy"}: code

```
export function q(x,o){return x?o.read():o.read()}
```
