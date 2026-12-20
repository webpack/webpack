## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] name[24,25] ([25,26] )[26,27] ;[27,28] const[29,34] name[35,36] =[37,38] name[39,40] ;[40,41] try[42,45] {[46,47] name[48,49] ([49,50] name[50,51] )[51,52] }[53,54] catch[55,60] ([61,62] name[62,63] )[63,64] {[65,66] name[67,68] ([68,69] name[69,70] )[70,71] }[72,73] }[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: FunctionDeclaration[0,75]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,75]
      body[0]: VariableDeclaration[14,28] kind="const"
        declarations: VariableDeclarator[20,27]
          id: Identifier[20,21] name="t"
          init: CallExpression[24,27]
            callee: Identifier[24,25] name="g"
      body[1]: VariableDeclaration[29,41] kind="const"
        declarations: VariableDeclarator[35,40]
          id: Identifier[35,36] name="a"
          init: Identifier[39,40] name="t"
      body[2]: TryStatement[42,73]
        block: BlockStatement[46,54]
          body: ExpressionStatement[48,52]
            expression: CallExpression[48,52]
              callee: Identifier[48,49] name="h"
              arguments: Identifier[50,51] name="a"
        handler: CatchClause[55,73]
          param: Identifier[62,63] name="e"
          body: BlockStatement[65,73]
            body: ExpressionStatement[67,71]
              expression: CallExpression[67,71]
                callee: Identifier[67,68] name="h"
                arguments: Identifier[69,70] name="e"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const t = g();
  const a = t;
  try {
    h(a);
  } catch (e) {
    h(e);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){const t=g();const a=t;try{h(a)}catch(e){h(e)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){let t=g();try{h(t)}catch(t){h(t)}}
```

## prints {"mode":"copy"}: code

```
function f(){ const t = g(); const a = t; try { h(a) } catch (e) { h(e) } }
```
