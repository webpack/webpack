## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] string[21,30|22,29]="test.js" ;[30,31] import[32,38] ([38,39] name[39,51] )[51,52] .[52,53] name[53,57] ([57,58] ([58,59] )[59,60] =>[61,63] {[64,65] }[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: Identifier[6,18] name="testVariable"
      init: Literal[21,30] value="test.js" raw="'test.js'"
  body[1]: ExpressionStatement[32,68]
    expression: CallExpression[32,67]
      callee: MemberExpression[32,57]
        object: ImportExpression[32,52]
          source: Identifier[39,51] name="testVariable"
        property: Identifier[53,57] name="then"
      arguments: ArrowFunctionExpression[58,66]
        body: BlockStatement[64,66]
```

## prints {"mode":"beautify"}: code

```
const testVariable = "test.js";
import(testVariable).then(() => {});
```

## prints {"mode":"minify"}: code

```
const testVariable="test.js";import(testVariable).then(()=>{});
```

## prints {"mode":"copy"}: code

```
const testVariable = 'test.js';
import(testVariable).then(() => {});

```
