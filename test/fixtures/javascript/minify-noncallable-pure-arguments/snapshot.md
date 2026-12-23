## tokenizes: tokens

```
[[0,1] ][1,2] ([2,3] {[3,4] name[9,10] ([10,11] )[11,12] {[13,14] if[23,25] ([26,27] name[27,28] )[28,29] {[30,31] var[44,47] name[48,49] =[50,51] [[52,53] ][53,54] ;[54,55] try[68,71] {[72,73] for[90,93] ([94,95] name[95,96] [[96,97] name[97,98] ][98,99] ;[99,100] ;[101,102] )[103,104] ;[104,105] }[118,119] catch[120,125] {[126,127] }[127,128] }[137,138] }[143,144] ,[144,145] }[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body: ExpressionStatement[0,149]
    expression: CallExpression[0,148]
      callee: ArrayExpression[0,2]
      arguments: ObjectExpression[3,147]
        properties: Property[9,144] method kind="init"
          key: Identifier[9,10] name="d"
          value: FunctionExpression[10,144]
            body: BlockStatement[13,144]
              body: IfStatement[23,138]
                test: Identifier[27,28] name="a"
                consequent: BlockStatement[30,138]
                  body[0]: VariableDeclaration[44,55] kind="var"
                    declarations: VariableDeclarator[48,54]
                      id: Identifier[48,49] name="b"
                      init: ArrayExpression[52,54]
                  body[1]: TryStatement[68,128]
                    block: BlockStatement[72,119]
                      body: ForStatement[90,105]
                        init: MemberExpression[95,99] computed
                          object: Identifier[95,96] name="b"
                          property: Identifier[97,98] name="c"
                        body: EmptyStatement[104,105]
                    handler: CatchClause[120,128]
                      body: BlockStatement[126,128]
```

## prints {"mode":"beautify"}: code

```
[]({
  d() {
    if (a) {
      var b = [];
      try {
        for (b[c]; ;) ;
      } catch {}
    }
  },
});
```

## prints {"mode":"minify"}: code

```
[]({d(){if(a){var b=[];try{for(b[c];;);}catch{}}}});
```

## prints {"compress":{"defaults":true,"passes":10},"mangle":{"toplevel":true},"mode":"minify"}: code

```
[]();
```

## prints {"mode":"copy"}: code

```
[]({
    d() {
        if (a) {
            var b = [];
            try {
                for (b[c]; ; );
            } catch {}
        }
    },
});

```

## prints {"mode":"minify","compress":{"unused":false},"mangle":{"toplevel":true}}: code

```
[]({d(){if(a){var r=[];try{for(r[c];;);}catch{}}}});
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":true}}: code

```
[]({d(){if(a){var r=[];try{for(r[c];;);}catch{}}}});
```
