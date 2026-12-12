## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] typeof[14,20] name[21,22] ==/!=/===/!==[22,25] name[25,26] &&[26,28] name[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,30]
      body: ExpressionStatement[14,29]
        expression: LogicalExpression[14,29] operator="&&"
          left: BinaryExpression[14,26] operator="==="
            left: UnaryExpression[14,22] prefix operator="typeof"
              argument: Identifier[21,22] name="x"
            right: Identifier[25,26] name="y"
          right: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  typeof x === y && x;
}
```

## prints {"mode":"minify"}: code

```
function f(y){typeof x===y&&x}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(y){typeof x===y&&x}
```

## prints {"mode":"copy"}: code

```
function f(y){typeof x===y&&x}
```
