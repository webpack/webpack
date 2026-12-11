## tokenizes: tokens

```
comment[0,52|2,52|0,2]// class[53,58] name[59,60] {[61,62] name[65,74] ([74,75] )[75,76] {[77,78] comment[83,104|85,102|83,85]/* ([105,106] this[106,110] .[110,111] name[111,112] )[112,113] .[113,114] name[114,120] comment[121,125|123,125|121,123]// }[128,129] }[130,131] comment[133,185|135,185|133,135]// ;[186,187] ([187,188] comment[188,223|190,221|188,190]/* ([224,225] name[225,232] )[232,233] )[233,234] ([234,235] name[235,240] )[240,241] comment[242,246|244,246|242,244]// ;[247,248] comment[248,283|250,281|248,250]/* ([284,285] name[285,292] )[292,293] ([293,294] name[294,299] )[299,300] comment[301,305|303,305|301,303]// comment[307,325|309,325|307,309]// ;[326,327] comment[327,362|329,360|327,329]/* [[363,364] name[364,371] ][371,372] ([372,373] name[373,378] )[378,379] comment[380,384|382,384|380,382]// ;[385,386] comment[386,421|388,419|386,388]/* name[422,429] ([429,430] name[430,435] )[435,436] comment[437,441|439,441|437,439]// ;[443,444] comment[444,473|446,471|444,446]/* ([474,475] [[475,476] ][476,477] )[477,478] ([478,479] name[479,484] )[484,485] comment[486,490|488,490|486,488]// ;[492,493] comment[493,527|495,525|493,495]/* ([528,529] name[529,532] )[532,533] ([533,534] name[534,539] )[539,540] comment[541,545|543,545|541,543]// end=546
```

## parses: tree

```
Program[0,546] sourceType="module"
  body[0]: ClassDeclaration[53,131]
    id: Identifier[59,60] name="C"
    body: ClassBody[61,131]
      body: MethodDefinition[65,129] kind="method"
        key: Identifier[65,74] name="typeCastS"
        value: FunctionExpression[74,129]
          body: BlockStatement[77,129]
            body: ExpressionStatement[105,120]
              expression: MemberExpression[105,120]
                object: MemberExpression[106,112]
                  object: ThisExpression[106,110]
                  property: Identifier[111,112] name="s"
                property: Identifier[114,120] name="length"
  body[1]: EmptyStatement[186,187]
  body[2]: ExpressionStatement[187,248]
    expression: CallExpression[187,241]
      callee: Identifier[225,232] name="onToken"
      arguments: Identifier[235,240] name="token"
  body[3]: ExpressionStatement[284,327]
    expression: CallExpression[284,300]
      callee: Identifier[285,292] name="onToken"
      arguments: Identifier[294,299] name="token"
  body[4]: ExpressionStatement[363,386]
    expression: CallExpression[363,379]
      callee: ArrayExpression[363,372]
        elements: Identifier[364,371] name="onToken"
      arguments: Identifier[373,378] name="token"
  body[5]: ExpressionStatement[422,444]
    expression: CallExpression[422,436]
      callee: Identifier[422,429] name="onToken"
      arguments: Identifier[430,435] name="token"
  body[6]: ExpressionStatement[474,493]
    expression: CallExpression[474,485]
      callee: ArrayExpression[475,477]
      arguments: Identifier[479,484] name="token"
  body[7]: ExpressionStatement[528,540]
    expression: CallExpression[528,540]
      callee: Identifier[529,532] name="foo"
      arguments: Identifier[534,539] name="token"
```

## prints {"mode":"beautify"}: code

```
class C {
  typeCastS() {
    this.s.length;
  }
}
onToken(token);
onToken(token);
[onToken](token);
onToken(token);
[](token);
foo(token);
```

## prints {"mode":"minify"}: code

```
class C{typeCastS(){this.s.length}}onToken(token);onToken(token);[onToken](token);onToken(token);[](token);foo(token);
```

## prints {"mode":"copy"}: code

```
// https://github.com/prettier/prettier/issues/18307
class C {
  typeCastS() {
    /** @type {string} */ (this.s).length // 7
  }
}

// https://github.com/prettier/prettier/issues/12794
;(/** @type {(token: Token)=>void} */ (onToken))(token) // 1
;/** @type {(token: Token)=>void} */ (onToken)(token) // 2

// unparenthesized
;/** @type {(token: Token)=>void} */ [onToken](token) // 3
;/** @type {(token: Token)=>void} */ onToken(token) // 4

;/* not a type cast comment */ ([])(token) // 5

;/* don't need leading semicolon */ (foo)(token) // 5

```
