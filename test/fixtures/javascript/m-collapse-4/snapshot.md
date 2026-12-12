## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] var[23,26] name[27,28] =[29,30] {[31,32] name[33,34] :[34,35] name[36,37] }[38,39] ;[39,40] if[41,43] ([44,45] name[45,46] ([46,47] )[47,48] )[48,49] {[50,51] name[52,55] name[56,57] =[58,59] name[60,61] ([61,62] )[62,63] ;[63,64] name[65,66] ([66,67] name[67,68] ,[68,69] name[70,71] ,[71,72] name[73,74] )[74,75] ;[75,76] }[77,78] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExportNamedDeclaration[0,80]
    declaration: FunctionDeclaration[7,80]
      id: Identifier[16,17] name="m"
      params: Identifier[18,19] name="p"
      body: BlockStatement[21,80]
        body[0]: VariableDeclaration[23,40] kind="var"
          declarations: VariableDeclarator[27,39]
            id: Identifier[27,28] name="o"
            init: ObjectExpression[31,39]
              properties: Property[33,37] kind="init"
                key: Identifier[33,34] name="x"
                value: Identifier[36,37] name="p"
        body[1]: IfStatement[41,78]
          test: CallExpression[45,48]
            callee: Identifier[45,46] name="g"
          consequent: BlockStatement[50,78]
            body[0]: VariableDeclaration[52,64] kind="let"
              declarations: VariableDeclarator[56,63]
                id: Identifier[56,57] name="q"
                init: CallExpression[60,63]
                  callee: Identifier[60,61] name="k"
            body[1]: ExpressionStatement[65,76]
              expression: CallExpression[65,75]
                callee: Identifier[65,66] name="h"
                arguments[0]: Identifier[67,68] name="o"
                arguments[1]: Identifier[70,71] name="q"
                arguments[2]: Identifier[73,74] name="q"
```

## prints {"mode":"beautify"}: code

```
export function m(p) {
  var o = { x: p };
  if (g()) {
    let q = k();
    h(o, q, q);
  }
}
```

## prints {"mode":"minify"}: code

```
export function m(p){var o={x:p};if(g()){let q=k();h(o,q,q)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"module":true}: code

```
export function m(o){var p={x:o};if(g()){let o=k();h(p,o,o)}}
```

## prints {"mode":"copy"}: code

```
export function m(p) { var o = { x: p }; if (g()) { let q = k(); h(o, q, q); } }

```
