## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[20,23] name[24,25] ;[25,26] name[26,27] =[27,28] name[28,29] =[29,30] function[30,38] ([38,39] )[39,40] {[40,41] }[41,42] ;[42,43] return[43,49] name[50,51] .[51,52] name[52,56] }[56,57] var[57,60] name[61,62] ;[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExportNamedDeclaration[0,57]
    declaration: FunctionDeclaration[7,57]
      id: Identifier[16,17] name="r"
      body: BlockStatement[19,57]
        body[0]: VariableDeclaration[20,26] kind="var"
          declarations: VariableDeclarator[24,25]
            id: Identifier[24,25] name="i"
        body[1]: ExpressionStatement[26,43]
          expression: AssignmentExpression[26,42] operator="="
            left: Identifier[26,27] name="o"
            right: AssignmentExpression[28,42] operator="="
              left: Identifier[28,29] name="i"
              right: FunctionExpression[30,42]
                body: BlockStatement[40,42]
        body[2]: ReturnStatement[43,56]
          argument: MemberExpression[50,56]
            object: Identifier[50,51] name="o"
            property: Identifier[52,56] name="name"
  body[1]: VariableDeclaration[57,63] kind="var"
    declarations: VariableDeclarator[61,62]
      id: Identifier[61,62] name="o"
```

## prints {"mode":"beautify"}: code

```
export function r() {
  var i;
  o = i = function () {};
  return o.name;
}
var o;
```

## prints {"mode":"minify"}: code

```
export function r(){var i;o=i=function(){};return o.name}var o;
```

## prints {"mode":"copy"}: code

```
export function r(){var i;o=i=function(){};return o.name}var o;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function r(){return function(){}.name}
```
