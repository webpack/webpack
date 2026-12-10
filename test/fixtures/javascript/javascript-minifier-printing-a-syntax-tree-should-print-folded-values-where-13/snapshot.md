## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] ,[19,20] name[21,22] ,[22,23] name[24,25] =[26,27] ([28,29] name[29,30] ?[31,32] false[33,38] :[39,40] !/~[41,42] !/~[42,43] name[43,44] .[44,45] name[45,46] )[46,47] )[47,48] =>[49,51] name[52,53] ([53,54] name[54,55] ,[55,56] name[57,58] ,[58,59] name[60,61] )[61,62] ;[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExportNamedDeclaration[0,63]
    declaration: VariableDeclaration[7,63] kind="const"
      declarations: VariableDeclarator[13,62]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,62] expression
          params[0]: Identifier[18,19] name="a"
          params[1]: Identifier[21,22] name="b"
          params[2]: AssignmentPattern[24,47]
            left: Identifier[24,25] name="c"
            right: ConditionalExpression[29,46]
              test: Identifier[29,30] name="x"
              consequent: Literal[33,38] value=false raw="false"
              alternate: UnaryExpression[41,46] prefix operator="!"
                argument: UnaryExpression[42,46] prefix operator="!"
                  argument: MemberExpression[43,46]
                    object: Identifier[43,44] name="b"
                    property: Identifier[45,46] name="d"
          body: CallExpression[52,62]
            callee: Identifier[52,53] name="g"
            arguments[0]: Identifier[54,55] name="a"
            arguments[1]: Identifier[57,58] name="b"
            arguments[2]: Identifier[60,61] name="c"
```

## prints {"mode":"beautify"}: code

```
export const f = (a, b, c = (x ? false : !!b.d)) => g(a, b, c);
```

## prints {"mode":"minify"}: code

```
export const f=(a,b,c=(x?false:!!b.d))=>g(a,b,c);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const f=(a,b,c=!x&&!!b.d)=>g(a,b,c);
```
