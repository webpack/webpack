## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] ([21,22] function[22,30] ([31,32] name[32,33] )[33,34] {[35,36] return[38,44] +/-[45,46] name[46,47] ;[47,48] }[49,50] )[50,51] ([51,52] num[52,53] ||[54,56] ([57,58] name[58,68] .[68,69] name[69,70] ,[70,71] name[72,82] .[82,83] name[83,84] )[84,85] )[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body: ExportNamedDeclaration[0,87]
    declaration: VariableDeclaration[7,87] kind="const"
      declarations: VariableDeclarator[13,86]
        id: Identifier[13,18] name="value"
        init: CallExpression[21,86]
          callee: FunctionExpression[22,50]
            params: Identifier[32,33] name="r"
            body: BlockStatement[35,50]
              body: ReturnStatement[38,48]
                argument: UnaryExpression[45,47] prefix operator="-"
                  argument: Identifier[46,47] name="r"
          arguments: LogicalExpression[52,85] operator="||"
            left: Literal[52,53] value=0 raw="0"
            right: SequenceExpression[58,84]
              expressions[0]: MemberExpression[58,70]
                object: Identifier[58,68] name="globalThis"
                property: Identifier[69,70] name="a"
              expressions[1]: MemberExpression[72,84]
                object: Identifier[72,82] name="globalThis"
                property: Identifier[83,84] name="b"
```

## prints {"mode":"beautify"}: code

```
export const value =
  function (r) {
    return -r;
  }(0 || (globalThis.a, globalThis.b));
```

## prints {"mode":"minify"}: code

```
export const value=function(r){return-r}(0||(globalThis.a,globalThis.b));
```

## prints {"mode":"copy"}: code

```
export const value = (function (r) {
	return -r;
})(0 || (globalThis.a, globalThis.b));

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const value=-(globalThis.a,globalThis.b);
```
