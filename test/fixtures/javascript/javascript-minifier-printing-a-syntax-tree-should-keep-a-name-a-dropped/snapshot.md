## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,25] ([25,26] )[26,27] {[28,29] name[30,31] =[32,33] num[34,35] }[36,37] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] )[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=5 raw="5"
  body[1]: FunctionDeclaration[11,37]
    id: Identifier[20,25] name="reset"
    body: BlockStatement[28,37]
      body: ExpressionStatement[30,35]
        expression: AssignmentExpression[30,35] operator="="
          left: Identifier[30,31] name="a"
          right: Literal[34,35] value=6 raw="6"
  body[2]: ExpressionStatement[38,53]
    expression: CallExpression[38,52]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: Identifier[50,51] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 5;
function reset() {
  a = 6;
}
console.log(a);
```

## prints {"mode":"minify"}: code

```
var a=5;function reset(){a=6}console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
var a=5;console.log(a);
```

## prints {"mode":"copy"}: code

```
var a = 5; function reset() { a = 6 } console.log(a);
```
