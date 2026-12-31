## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,101|80,101|78,80]// function[102,110] *[110,111] name[112,113] ([113,114] )[114,115] {[116,117] name[120,121] ?[122,123] name[124,129] name[130,135] ([135,136] name[136,137] )[137,138] :[139,140] name[141,142] ;[142,143] name[146,147] ?[148,149] name[150,155] *[155,156] name[157,162] ([162,163] name[163,164] )[164,165] :[166,167] name[168,169] ;[169,170] name[173,174] ?[175,176] name[177,178] =[179,180] name[181,186] name[187,192] ([192,193] name[193,194] )[194,195] :[196,197] name[198,199] ;[199,200] }[201,202] name[203,208] function[209,217] name[218,219] ([219,220] )[220,221] {[222,223] name[226,227] ?[228,229] name[230,235] name[236,241] ([241,242] name[242,243] )[243,244] :[245,246] name[247,248] ;[248,249] }[250,251] name[252,253] ?[254,255] ([256,257] )[257,258] =>[259,261] name[262,267] ([267,268] name[268,269] )[269,270] :[271,272] name[273,274] ;[274,275] switch[276,282] ([283,284] name[284,285] )[285,286] {[287,288] case[291,295] name[296,301] ([301,302] name[302,303] )[303,304] :[304,305] break[306,311] ;[311,312] }[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: FunctionDeclaration[102,202] generator
    id: Identifier[112,113] name="g"
    body: BlockStatement[116,202]
      body[0]: ExpressionStatement[120,143]
        expression: ConditionalExpression[120,142]
          test: Identifier[120,121] name="a"
          consequent: YieldExpression[124,138]
            argument: CallExpression[130,138]
              callee: Identifier[130,135] name="async"
              arguments: Identifier[136,137] name="x"
          alternate: Identifier[141,142] name="y"
      body[1]: ExpressionStatement[146,170]
        expression: ConditionalExpression[146,169]
          test: Identifier[146,147] name="a"
          consequent: YieldExpression[150,165] delegate
            argument: CallExpression[157,165]
              callee: Identifier[157,162] name="async"
              arguments: Identifier[163,164] name="x"
          alternate: Identifier[168,169] name="y"
      body[2]: ExpressionStatement[173,200]
        expression: ConditionalExpression[173,199]
          test: Identifier[173,174] name="a"
          consequent: AssignmentExpression[177,195] operator="="
            left: Identifier[177,178] name="b"
            right: YieldExpression[181,195]
              argument: CallExpression[187,195]
                callee: Identifier[187,192] name="async"
                arguments: Identifier[193,194] name="x"
          alternate: Identifier[198,199] name="y"
  body[1]: FunctionDeclaration[203,251] async
    id: Identifier[218,219] name="f"
    body: BlockStatement[222,251]
      body: ExpressionStatement[226,249]
        expression: ConditionalExpression[226,248]
          test: Identifier[226,227] name="a"
          consequent: AwaitExpression[230,244]
            argument: CallExpression[236,244]
              callee: Identifier[236,241] name="async"
              arguments: Identifier[242,243] name="x"
          alternate: Identifier[247,248] name="y"
  body[2]: ExpressionStatement[252,275]
    expression: ConditionalExpression[252,274]
      test: Identifier[252,253] name="x"
      consequent: ArrowFunctionExpression[256,270] expression
        body: CallExpression[262,270]
          callee: Identifier[262,267] name="async"
          arguments: Identifier[268,269] name="x"
      alternate: Identifier[273,274] name="y"
  body[3]: SwitchStatement[276,314]
    discriminant: Identifier[284,285] name="y"
    cases: SwitchCase[291,312]
      test: CallExpression[296,304]
        callee: Identifier[296,301] name="async"
        arguments: Identifier[302,303] name="x"
      consequent: BreakStatement[306,312]
```

## prints {"mode":"beautify"}: code

```
function* g() {
  a ? yield async(x) : y;
  a ? yield* async(x) : y;
  a ? b = yield async(x) : y;
}
async function f() {
  a ? await async(x) : y;
}
x ? () => async(x) : y;
switch (y) {
  case async(x):
    break;
}
```

## prints {"mode":"minify"}: code

```
function*g(){a?yield async(x):y;a?yield*async(x):y;a?b=yield async(x):y}async function f(){a?await async(x):y}x?()=>async(x):y;switch(y){case async(x):break}
```

## prints {"mode":"copy"}: code

```
// `async(x)` followed by `:` is only an arrow function if the type after `:`
// is followed by `=>`.
function* g() {
  a ? yield async(x) : y;
  a ? yield* async(x) : y;
  a ? b = yield async(x) : y;
}
async function f() {
  a ? await async(x) : y;
}
x ? () => async(x) : y;
switch (y) {
  case async(x): break;
}

```
