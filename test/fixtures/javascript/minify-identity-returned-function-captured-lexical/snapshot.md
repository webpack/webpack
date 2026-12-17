## tokenizes: tokens

```
const[0,5] name[6,8] =[8,9] name[9,10] =>[10,12] name[12,13] ;[13,14] name[14,17] name[18,23] =[23,24] num[24,25] ;[25,26] function[26,34] name[35,38] ([38,39] name[39,44] )[44,45] {[45,46] return[46,52] name[53,55] ([55,56] name[56,57] =>[57,59] name[59,60] +/-[60,61] name[61,66] )[66,67] ([67,68] num[68,69] )[69,70] }[70,71] name[71,78] .[78,79] name[79,82] ([82,83] name[83,86] ([86,87] num[87,88] )[88,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[9,13] expression
        params: Identifier[9,10] name="x"
        body: Identifier[12,13] name="x"
  body[1]: VariableDeclaration[14,26] kind="let"
    declarations: VariableDeclarator[18,25]
      id: Identifier[18,23] name="outer"
      init: Literal[24,25] value=7 raw="7"
  body[2]: FunctionDeclaration[26,71]
    id: Identifier[35,38] name="run"
    params: Identifier[39,44] name="outer"
    body: BlockStatement[45,71]
      body: ReturnStatement[46,70]
        argument: CallExpression[53,70]
          callee: CallExpression[53,67]
            callee: Identifier[53,55] name="id"
            arguments: ArrowFunctionExpression[56,66] expression
              params: Identifier[56,57] name="x"
              body: BinaryExpression[59,66] operator="+"
                left: Identifier[59,60] name="x"
                right: Identifier[61,66] name="outer"
          arguments: Literal[68,69] value=1 raw="1"
  body[3]: ExpressionStatement[71,91]
    expression: CallExpression[71,90]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: CallExpression[83,89]
        callee: Identifier[83,86] name="run"
        arguments: Literal[87,88] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
let outer = 7;
function run(outer) {
  return id((x) => x + outer)(1);
}
console.log(run(3));
```

## prints {"mode":"minify"}: code

```
const id=x=>x;let outer=7;function run(outer){return id(x=>x+outer)(1)}console.log(run(3));
```

## prints {"compress":{"defaults":false,"evaluate":true,"inline":true,"reduce_vars":true,"side_effects":true,"unused":true,"toplevel":true},"mangle":false,"module":false,"mode":"minify","ecma":2020}: code

```
console.log((x=>x+3)(1));
```

## prints {"mode":"copy"}: code

```
const id=x=>x;let outer=7;function run(outer){return id(x=>x+outer)(1)}console.log(run(3));

```
