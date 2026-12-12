## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] name[21,22] /[22,23] +/-[23,24] name[24,32] ,[32,33] +/-[33,34] name[34,42] /[42,43] name[43,44] ,[44,45] ([45,46] +/-[46,47] name[47,55] )[55,56] .[56,57] name[57,58] ][58,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,60]
      body: ReturnStatement[14,59]
        argument: ArrayExpression[20,59]
          elements[0]: BinaryExpression[21,32] operator="/"
            left: Identifier[21,22] name="a"
            right: UnaryExpression[23,32] prefix operator="-"
              argument: Identifier[24,32] name="Infinity"
          elements[1]: BinaryExpression[33,44] operator="/"
            left: UnaryExpression[33,42] prefix operator="-"
              argument: Identifier[34,42] name="Infinity"
            right: Identifier[43,44] name="a"
          elements[2]: MemberExpression[45,58]
            object: UnaryExpression[46,55] prefix operator="-"
              argument: Identifier[47,55] name="Infinity"
            property: Identifier[57,58] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [a / -Infinity, -Infinity / a, (-Infinity).x];
}
```

## prints {"mode":"minify"}: code

```
function f(a){return[a/-Infinity,-Infinity/a,(-Infinity).x]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return[n/-(1/0),-1/0/n,(-(1/0)).x]}
```

## prints {"mode":"copy"}: code

```
function f(a){return[a/-Infinity,-Infinity/a,(-Infinity).x]}
```
