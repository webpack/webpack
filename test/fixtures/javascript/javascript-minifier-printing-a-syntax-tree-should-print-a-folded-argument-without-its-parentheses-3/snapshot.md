## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] ([21,22] function[22,30] ([31,32] name[32,33] )[33,34] {[35,36] return[38,44] +/-[45,46] name[46,47] ;[47,48] }[49,50] )[50,51] ([51,52] num[52,53] &&[54,56] name[57,67] .[67,68] name[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: ExportNamedDeclaration[0,71]
    declaration: VariableDeclaration[7,71] kind="const"
      declarations: VariableDeclarator[13,70]
        id: Identifier[13,18] name="value"
        init: CallExpression[21,70]
          callee: FunctionExpression[22,50]
            params: Identifier[32,33] name="r"
            body: BlockStatement[35,50]
              body: ReturnStatement[38,48]
                argument: UnaryExpression[45,47] prefix operator="-"
                  argument: Identifier[46,47] name="r"
          arguments: LogicalExpression[52,69] operator="&&"
            left: Literal[52,53] value=1 raw="1"
            right: MemberExpression[57,69]
              object: Identifier[57,67] name="globalThis"
              property: Identifier[68,69] name="a"
```

## prints {"mode":"beautify"}: code

```
export const value =
  function (r) {
    return -r;
  }(1 && globalThis.a);
```

## prints {"mode":"minify"}: code

```
export const value=function(r){return-r}(1&&globalThis.a);
```

## prints {"mode":"copy"}: code

```
export const value = (function (r) {
	return -r;
})(1 && globalThis.a);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const value=-globalThis.a;
```
