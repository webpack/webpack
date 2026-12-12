## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] function[13,21] ([22,23] )[23,24] {[25,26] return[27,33] name[34,35] ([35,36] )[36,37] ;[37,38] }[39,40] }[41,42] ;[42,43] var[44,47] name[48,49] =[50,51] [[52,53] name[53,54] ][54,55] ;[55,56] export[57,63] {[64,65] name[66,67] ,[67,68] name[69,70] name[71,73] name[74,75] }[76,77] ;[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: VariableDeclaration[0,43] kind="var"
    declarations: VariableDeclarator[4,42]
      id: Identifier[4,5] name="c"
      init: ObjectExpression[8,42]
        properties: Property[10,40] kind="init"
          key: Identifier[10,11] name="a"
          value: FunctionExpression[13,40]
            body: BlockStatement[25,40]
              body: ReturnStatement[27,38]
                argument: CallExpression[34,37]
                  callee: Identifier[34,35] name="b"
  body[1]: VariableDeclaration[44,56] kind="var"
    declarations: VariableDeclarator[48,55]
      id: Identifier[48,49] name="d"
      init: ArrayExpression[52,55]
        elements: Identifier[53,54] name="b"
  body[2]: ExportNamedDeclaration[57,78]
    specifiers[0]: ExportSpecifier[66,67]
      local: Identifier[66,67] name="c"
      exported: Identifier[66,67] name="c"
    specifiers[1]: ExportSpecifier[69,75]
      local: Identifier[69,70] name="d"
      exported: Identifier[74,75] name="e"
```

## prints {"mode":"beautify"}: code

```
var c =
  {
    a: function() {
      return b();
    }
  };
var d = [b];
export { c, d as e };
```

## prints {"mode":"minify"}: code

```
var c={a:function(){return b()}};var d=[b];export{c,d as e};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
var c={a:function(){return b()}},e=[b];export{c,e};
```

## prints {"mode":"copy"}: code

```
var c = { a: function () { return b(); } };
var d = [b];
export { c, d as e };

```
