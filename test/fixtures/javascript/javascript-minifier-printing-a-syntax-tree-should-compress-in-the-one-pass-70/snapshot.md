## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] ;[12,13] var[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] function[21,29] name[30,32] ([32,33] )[33,34] {[34,35] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] )[48,49] ;[49,50] name[50,52] ([52,53] )[53,54] }[54,55] function[55,63] name[64,66] ([66,67] )[67,68] {[68,69] name[69,71] ([71,72] )[72,73] }[73,74] name[74,75] =[75,76] num[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    declaration: VariableDeclaration[7,13] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="f"
  body[1]: VariableDeclaration[13,21] kind="var"
    declarations: VariableDeclarator[17,20]
      id: Identifier[17,18] name="f"
      init: Literal[19,20] value=0 raw="0"
  body[2]: FunctionDeclaration[21,55]
    id: Identifier[30,32] name="d1"
    body: BlockStatement[34,55]
      body[0]: ExpressionStatement[35,50]
        expression: CallExpression[35,49]
          callee: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
          arguments: Identifier[47,48] name="f"
      body[1]: ExpressionStatement[50,54]
        expression: CallExpression[50,54]
          callee: Identifier[50,52] name="d2"
  body[3]: FunctionDeclaration[55,74]
    id: Identifier[64,66] name="d2"
    body: BlockStatement[68,74]
      body: ExpressionStatement[69,73]
        expression: CallExpression[69,73]
          callee: Identifier[69,71] name="d1"
  body[4]: ExpressionStatement[74,77]
    expression: AssignmentExpression[74,77] operator="="
      left: Identifier[74,75] name="f"
      right: Literal[76,77] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export var f;
var f = 0;
function d1() {
  console.log(f);
  d2();
}
function d2() {
  d1();
}
f = 1;
```

## prints {"mode":"minify"}: code

```
export var f;var f=0;function d1(){console.log(f);d2()}function d2(){d1()}f=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export var f;var f=0;f=1;
```

## prints {"mode":"copy"}: code

```
export var f;var f=0;function d1(){console.log(f);d2()}function d2(){d1()}f=1
```
