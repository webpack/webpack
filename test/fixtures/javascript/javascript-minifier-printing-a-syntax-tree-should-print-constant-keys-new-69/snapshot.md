## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] var[21,24] name[25,26] ;[26,27] name[27,28] =[28,29] {[29,30] name[30,31] :[31,32] name[32,33] =>[33,35] name[35,36] *[36,37] num[37,38] ,[38,39] name[39,40] :[40,41] [[41,42] function[42,50] ([50,51] )[51,52] {[52,53] return[53,59] num[60,61] }[61,62] ][62,63] }[63,64] ;[64,65] name[65,66] .[66,67] name[67,70] ([70,71] name[71,72] )[72,73] }[73,74] export[74,80] function[81,89] name[90,91] ([91,92] name[92,93] )[93,94] {[94,95] var[95,98] name[99,100] =[100,101] {[101,102] name[102,103] :[103,104] ([104,105] )[105,106] =>[106,108] num[108,109] }[109,110] ;[110,111] for[111,114] ([114,115] ;[115,116] ;[116,117] )[117,118] name[118,119] .[119,120] name[120,123] ([123,124] name[124,125] )[125,126] }[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: ExportNamedDeclaration[0,74]
    declaration: FunctionDeclaration[7,74]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="r"
      body: BlockStatement[20,74]
        body[0]: VariableDeclaration[21,27] kind="var"
          declarations: VariableDeclarator[25,26]
            id: Identifier[25,26] name="t"
        body[1]: ExpressionStatement[27,65]
          expression: AssignmentExpression[27,64] operator="="
            left: Identifier[27,28] name="t"
            right: ObjectExpression[29,64]
              properties[0]: Property[30,38] kind="init"
                key: Identifier[30,31] name="d"
                value: ArrowFunctionExpression[32,38] expression
                  params: Identifier[32,33] name="x"
                  body: BinaryExpression[35,38] operator="*"
                    left: Identifier[35,36] name="x"
                    right: Literal[37,38] value=2 raw="2"
              properties[1]: Property[39,63] kind="init"
                key: Identifier[39,40] name="e"
                value: ArrayExpression[41,63]
                  elements: FunctionExpression[42,62]
                    body: BlockStatement[52,62]
                      body: ReturnStatement[53,61]
                        argument: Literal[60,61] value=1 raw="1"
        body[2]: ExpressionStatement[65,73]
          expression: CallExpression[65,73]
            callee: MemberExpression[65,70]
              object: Identifier[65,66] name="r"
              property: Identifier[67,70] name="add"
            arguments: Identifier[71,72] name="t"
  body[1]: ExportNamedDeclaration[74,127]
    declaration: FunctionDeclaration[81,127]
      id: Identifier[90,91] name="g"
      params: Identifier[92,93] name="r"
      body: BlockStatement[94,127]
        body[0]: VariableDeclaration[95,111] kind="var"
          declarations: VariableDeclarator[99,110]
            id: Identifier[99,100] name="t"
            init: ObjectExpression[101,110]
              properties: Property[102,109] kind="init"
                key: Identifier[102,103] name="a"
                value: ArrowFunctionExpression[104,109] expression
                  body: Literal[108,109] value=1 raw="1"
        body[1]: ForStatement[111,126]
          body: ExpressionStatement[118,126]
            expression: CallExpression[118,126]
              callee: MemberExpression[118,123]
                object: Identifier[118,119] name="r"
                property: Identifier[120,123] name="add"
              arguments: Identifier[124,125] name="t"
```

## prints {"mode":"beautify"}: code

```
export function f(r) {
  var t;
  t =
    {
      d: x => x * 2,
      e: [
        function() {
          return 1;
        }
      ]
    };
  r.add(t);
}
export function g(r) {
  var t = { a: () => 1 };
  for (;;) r.add(t);
}
```

## prints {"mode":"minify"}: code

```
export function f(r){var t;t={d:x=>x*2,e:[function(){return 1}]};r.add(t)}export function g(r){var t={a:()=>1};for(;;)r.add(t)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function f(r){r.add({d:r=>r*2,e:[function(){return 1}]})}export function g(r){for(var t={a:()=>1};;)r.add(t)}
```

## prints {"mode":"copy"}: code

```
export function f(r){var t;t={d:x=>x*2,e:[function(){return 1}]};r.add(t)}export function g(r){var t={a:()=>1};for(;;)r.add(t)}
```
