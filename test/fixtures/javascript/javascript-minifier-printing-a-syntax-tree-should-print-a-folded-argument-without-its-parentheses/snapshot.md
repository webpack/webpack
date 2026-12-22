## tokenizes: tokens

```
export[0,6] const[7,12] name[13,18] =[19,20] ([21,22] function[22,30] ([31,32] name[32,33] )[33,34] {[35,36] return[37,43] name[44,45] ==/!=/===/!==[46,49] name[50,53] ;[53,54] }[55,56] )[56,57] ([57,58] true[58,62] ?[63,64] name[65,68] :[69,70] name[71,76] name[77,84] .[84,85] name[85,92] ([92,93] num[93,94] )[94,95] )[95,96] ;[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body: ExportNamedDeclaration[0,97]
    declaration: VariableDeclaration[7,97] kind="const"
      declarations: VariableDeclarator[13,96]
        id: Identifier[13,18] name="value"
        init: CallExpression[21,96]
          callee: FunctionExpression[22,56]
            params: Identifier[32,33] name="r"
            body: BlockStatement[35,56]
              body: ReturnStatement[37,54]
                argument: BinaryExpression[44,53] operator="==="
                  left: Identifier[44,45] name="r"
                  right: Identifier[50,53] name="URL"
          arguments: ConditionalExpression[58,95]
            test: Literal[58,62] value=true raw="true"
            consequent: Identifier[65,68] name="URL"
            alternate: AwaitExpression[71,95]
              argument: CallExpression[77,95]
                callee: MemberExpression[77,92]
                  object: Identifier[77,84] name="Promise"
                  property: Identifier[85,92] name="resolve"
                arguments: Literal[93,94] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
export const value =
  function (r) {
    return r === URL;
  }(true ? URL : await Promise.resolve(0));
```

## prints {"mode":"minify"}: code

```
export const value=function(r){return r===URL}(true?URL:await Promise.resolve(0));
```

## prints {"mode":"copy"}: code

```
export const value = (function (r) { return r === URL; })(true ? URL : await Promise.resolve(0));

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const value=URL===URL;
```
