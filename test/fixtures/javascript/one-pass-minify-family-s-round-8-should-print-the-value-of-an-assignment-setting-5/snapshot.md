## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[20,23] name[24,25] ;[25,26] name[26,27] =[27,28] name[28,29] =[29,30] name[30,31] .[31,32] name[32,33] ;[33,34] return[34,40] name[41,42] ([42,43] )[43,44] }[44,45] var[45,48] name[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExportNamedDeclaration[0,45]
    declaration: FunctionDeclaration[7,45]
      id: Identifier[16,17] name="r"
      body: BlockStatement[19,45]
        body[0]: VariableDeclaration[20,26] kind="var"
          declarations: VariableDeclarator[24,25]
            id: Identifier[24,25] name="i"
        body[1]: ExpressionStatement[26,34]
          expression: AssignmentExpression[26,33] operator="="
            left: Identifier[26,27] name="o"
            right: AssignmentExpression[28,33] operator="="
              left: Identifier[28,29] name="i"
              right: MemberExpression[30,33]
                object: Identifier[30,31] name="a"
                property: Identifier[32,33] name="b"
        body[2]: ReturnStatement[34,44]
          argument: CallExpression[41,44]
            callee: Identifier[41,42] name="o"
  body[1]: VariableDeclaration[45,51] kind="var"
    declarations: VariableDeclarator[49,50]
      id: Identifier[49,50] name="o"
```

## prints {"mode":"beautify"}: code

```
export function r() {
  var i;
  o = i = a.b;
  return o();
}
var o;
```

## prints {"mode":"minify"}: code

```
export function r(){var i;o=i=a.b;return o()}var o;
```

## prints {"mode":"copy"}: code

```
export function r(){var i;o=i=a.b;return o()}var o;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function r(){return(0,a.b)()}
```
