## tokenizes: tokens

```
var[9,12] name[13,19] =[20,21] [[22,23] num[36,37] ,[37,38] null[51,55] ,[55,56] true[69,73] ,[73,74] string[87,92|88,91]="foo" ,[92,93] false[106,111] ,[111,112] +/-[125,126] num[126,127] /[128,129] num[130,131] ,[131,132] void[145,149] num[150,151] ,[151,152] ][161,162] ;[162,163] name[172,178] .[178,179] name[179,186] ([186,187] function[187,195] ([195,196] name[196,197] )[197,198] {[199,200] name[213,219] .[219,220] name[220,227] ([227,228] function[228,236] ([236,237] name[237,238] )[238,239] {[240,241] name[258,264] .[264,265] name[265,272] ([272,273] function[273,281] ([281,282] name[282,283] )[283,284] {[285,286] name[307,314] .[314,315] name[315,318] ([318,319] name[319,320] ?[321,322] name[323,324] ||[325,327] name[328,329] :[330,331] name[332,333] )[333,334] ;[334,335] }[352,353] )[353,354] ;[354,355] }[368,369] )[369,370] ;[370,371] }[380,381] )[381,382] ;[382,383] end=388
```

## parses: tree

```
Program[0,388] sourceType="module"
  body[0]: VariableDeclaration[9,163] kind="var"
    declarations: VariableDeclarator[13,162]
      id: Identifier[13,19] name="values"
      init: ArrayExpression[22,162]
        elements[0]: Literal[36,37] value=0 raw="0"
        elements[1]: Literal[51,55] raw="null"
        elements[2]: Literal[69,73] value=true raw="true"
        elements[3]: Literal[87,92] value="foo" raw="\"foo\""
        elements[4]: Literal[106,111] value=false raw="false"
        elements[5]: BinaryExpression[125,131] operator="/"
          left: UnaryExpression[125,127] prefix operator="-"
            argument: Literal[126,127] value=1 raw="1"
          right: Literal[130,131] value=0 raw="0"
        elements[6]: UnaryExpression[145,151] prefix operator="void"
          argument: Literal[150,151] value=0 raw="0"
  body[1]: ExpressionStatement[172,383]
    expression: CallExpression[172,382]
      callee: MemberExpression[172,186]
        object: Identifier[172,178] name="values"
        property: Identifier[179,186] name="forEach"
      arguments: FunctionExpression[187,381]
        params: Identifier[196,197] name="x"
        body: BlockStatement[199,381]
          body: ExpressionStatement[213,371]
            expression: CallExpression[213,370]
              callee: MemberExpression[213,227]
                object: Identifier[213,219] name="values"
                property: Identifier[220,227] name="forEach"
              arguments: FunctionExpression[228,369]
                params: Identifier[237,238] name="y"
                body: BlockStatement[240,369]
                  body: ExpressionStatement[258,355]
                    expression: CallExpression[258,354]
                      callee: MemberExpression[258,272]
                        object: Identifier[258,264] name="values"
                        property: Identifier[265,272] name="forEach"
                      arguments: FunctionExpression[273,353]
                        params: Identifier[282,283] name="z"
                        body: BlockStatement[285,353]
                          body: ExpressionStatement[307,335]
                            expression: CallExpression[307,334]
                              callee: MemberExpression[307,318]
                                object: Identifier[307,314] name="console"
                                property: Identifier[315,318] name="log"
                              arguments: ConditionalExpression[319,333]
                                test: Identifier[319,320] name="x"
                                consequent: LogicalExpression[323,329] operator="||"
                                  left: Identifier[323,324] name="y"
                                  right: Identifier[328,329] name="z"
                                alternate: Identifier[332,333] name="z"
```

## prints {"mode":"beautify"}: code

```
var values = [0, null, true, "foo", false, -1 / 0, void 0];
values.forEach(function (x) {
  values.forEach(function (y) {
    values.forEach(function (z) {
      console.log(x ? y || z : z);
    });
  });
});
```

## prints {"mode":"minify"}: code

```
var values=[0,null,true,"foo",false,-1/0,void 0];values.forEach(function(x){values.forEach(function(y){values.forEach(function(z){console.log(x?y||z:z)})})});
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var values=[0,null,!0,`foo`,!1,-1/0,void 0];values.forEach(function(o){values.forEach(function(a){values.forEach(function(l){console.log(o&&a||l)})})});
```

## prints {"mode":"copy"}: code

```

        var values = [
            0,
            null,
            true,
            "foo",
            false,
            -1 / 0,
            void 0,
        ];
        values.forEach(function(x) {
            values.forEach(function(y) {
                values.forEach(function(z) {
                    console.log(x ? y || z : z);
                });
            });
        });
    
```
