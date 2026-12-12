## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] name[21,27] [[27,28] name[28,29] ][29,30] =[30,31] num[31,32] ;[32,33] return[33,39] name[40,46] .[46,47] name[47,51] ([51,52] [[52,53] num[53,54] ][54,55] )[55,56] }[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body: ExportNamedDeclaration[0,57]
    declaration: FunctionDeclaration[7,57]
      id: Identifier[16,17] name="r"
      params: Identifier[18,19] name="g"
      body: BlockStatement[20,57]
        body[0]: ExpressionStatement[21,33]
          expression: AssignmentExpression[21,32] operator="="
            left: MemberExpression[21,30] computed
              object: Identifier[21,27] name="Object"
              property: Identifier[28,29] name="g"
            right: Literal[31,32] value=1 raw="1"
        body[1]: ReturnStatement[33,56]
          argument: CallExpression[40,56]
            callee: MemberExpression[40,51]
              object: Identifier[40,46] name="Object"
              property: Identifier[47,51] name="keys"
            arguments: ArrayExpression[52,55]
              elements: Literal[53,54] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export function r(g) {
  Object[g] = 1;
  return Object.keys([1]);
}
```

## prints {"mode":"minify"}: code

```
export function r(g){Object[g]=1;return Object.keys([1])}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function r(e){return Object[e]=1,Object.keys([1])}
```

## prints {"mode":"copy"}: code

```
export function r(g){Object[g]=1;return Object.keys([1])}
```
