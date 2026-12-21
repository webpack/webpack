## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] ([21,22] function[22,30] ([31,32] name[32,33] )[33,34] {[35,36] return[38,44] +/-[45,46] name[46,47] ;[47,48] }[49,50] )[50,51] ([51,52] true[52,56] ?[57,58] name[59,69] .[69,70] name[70,71] :[72,73] num[74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body: ExportNamedDeclaration[0,77]
    declaration: VariableDeclaration[7,77] kind="const"
      declarations: VariableDeclarator[13,76]
        id: Identifier[13,18] name="value"
        init: CallExpression[21,76]
          callee: FunctionExpression[22,50]
            params: Identifier[32,33] name="r"
            body: BlockStatement[35,50]
              body: ReturnStatement[38,48]
                argument: UnaryExpression[45,47] prefix operator="-"
                  argument: Identifier[46,47] name="r"
          arguments: ConditionalExpression[52,75]
            test: Literal[52,56] value=true raw="true"
            consequent: MemberExpression[59,71]
              object: Identifier[59,69] name="globalThis"
              property: Identifier[70,71] name="a"
            alternate: Literal[74,75] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export const value =
  function (r) {
    return -r;
  }(true ? globalThis.a : 0);
```

## prints {"mode":"minify"}: code

```
export const value=function(r){return-r}(true?globalThis.a:0);
```

## prints {"mode":"copy"}: code

```
export const value = (function (r) {
	return -r;
})(true ? globalThis.a : 0);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const value=-globalThis.a;
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":true,"module":true}: code

```
export const value=-(1?globalThis.a:0);
```
