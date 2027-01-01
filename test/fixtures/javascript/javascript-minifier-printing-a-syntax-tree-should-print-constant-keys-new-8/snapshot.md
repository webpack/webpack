## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] delete[20,26] name[27,33] [[33,34] string[34,43|35,42]="entries" ][43,44] ;[44,45] name[45,51] .[51,52] name[52,56] .[56,57] name[57,61] ;[61,62] return[62,68] [[68,69] name[69,75] .[75,76] name[76,80] ([80,81] [[81,82] num[82,83] ][83,84] )[84,85] ,[85,86] name[86,92] .[92,93] name[93,100] ([100,101] string[101,104|102,103]="a" )[104,105] ][105,106] }[106,107] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: ExportNamedDeclaration[0,107]
    declaration: FunctionDeclaration[7,107]
      id: Identifier[16,17] name="r"
      body: BlockStatement[19,107]
        body[0]: ExpressionStatement[20,45]
          expression: UnaryExpression[20,44] prefix operator="delete"
            argument: MemberExpression[27,44] computed
              object: Identifier[27,33] name="Object"
              property: Literal[34,43] value="entries" raw="\"entries\""
        body[1]: ExpressionStatement[45,62]
          expression: MemberExpression[45,61]
            object: MemberExpression[45,56]
              object: Identifier[45,51] name="Object"
              property: Identifier[52,56] name="keys"
            property: Identifier[57,61] name="call"
        body[2]: ReturnStatement[62,106]
          argument: ArrayExpression[68,106]
            elements[0]: CallExpression[69,85]
              callee: MemberExpression[69,80]
                object: Identifier[69,75] name="Object"
                property: Identifier[76,80] name="keys"
              arguments: ArrayExpression[81,84]
                elements: Literal[82,83] value=1 raw="1"
            elements[1]: CallExpression[86,105]
              callee: MemberExpression[86,100]
                object: Identifier[86,92] name="Object"
                property: Identifier[93,100] name="entries"
              arguments: Literal[101,104] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
export function r() {
  delete Object["entries"];
  Object.keys.call;
  return [Object.keys([1]), Object.entries("a")];
}
```

## prints {"mode":"minify"}: code

```
export function r(){delete Object["entries"];Object.keys.call;return[Object.keys([1]),Object.entries("a")]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function r(){return delete Object.entries,Object.keys.call,[["0"],Object.entries("a")]}
```

## prints {"mode":"copy"}: code

```
export function r(){delete Object["entries"];Object.keys.call;return[Object.keys([1]),Object.entries("a")]}
```
