## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] )[27,28] {[29,30] name[32,35] .[35,36] name[36,40] ([40,41] string[41,46|42,45]="foo" )[46,47] ;[47,48] return[50,56] num[57,58] ;[58,59] }[60,61] ([62,63] {[63,64] [[65,66] {[66,67] name[68,71] :[71,72] name[73,76] ([76,77] )[77,78] }[79,80] ][80,81] :[81,82] num[83,84] }[85,86] )[86,87] ;[87,88] ([89,90] {[90,91] [[92,93] [[93,94] name[94,97] ([97,98] )[98,99] ,[99,100] num[101,102] ][102,103] ][103,104] :[104,105] num[106,107] }[108,109] )[109,110] ;[110,111] ([112,113] {[113,114] [[115,116] {[116,117] name[118,119] :[119,120] name[121,124] ([124,125] )[125,126] }[127,128] ][128,129] :[129,130] name[131,134] ([134,135] )[135,136] ,[136,137] name[138,139] :[139,140] name[141,144] ([144,145] )[145,146] }[147,148] )[148,149] ;[149,150] ([151,152] {[152,153] [[154,155] string[155,158|156,157]="k" ][158,159] :[159,160] name[161,164] ([164,165] )[165,166] ,[166,167] ...[168,171] {[171,172] name[173,176] name[177,178] ([178,179] )[179,180] {[181,182] name[183,186] .[186,187] name[187,191] ([191,192] string[192,197|193,196]="get" )[197,198] ;[198,199] }[200,201] }[202,203] }[204,205] )[205,206] ;[206,207] var[208,211] name[212,216] =[217,218] {[219,220] [[221,222] {[222,223] name[224,227] :[227,228] name[229,232] ([232,233] )[233,234] }[235,236] ][236,237] :[237,238] num[239,240] }[241,242] ;[242,243] name[244,251] .[251,252] name[252,255] ([255,256] name[256,259] .[259,260] name[260,264] ([264,265] )[265,266] ,[266,267] name[268,274] .[274,275] name[275,279] ([279,280] name[280,284] )[284,285] .[285,286] name[286,290] ([290,291] )[291,292] )[292,293] ;[293,294] end=295
```

## parses: tree

```
Program[0,295] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,61]
    id: Identifier[23,26] name="foo"
    body: BlockStatement[29,61]
      body[0]: ExpressionStatement[32,48]
        expression: CallExpression[32,47]
          callee: MemberExpression[32,40]
            object: Identifier[32,35] name="log"
            property: Identifier[36,40] name="push"
          arguments: Literal[41,46] value="foo" raw="\"foo\""
      body[1]: ReturnStatement[50,59]
        argument: Literal[57,58] value=1 raw="1"
  body[2]: ExpressionStatement[62,88]
    expression: ObjectExpression[63,86]
      properties: Property[65,84] computed kind="init"
        key: ObjectExpression[66,80]
          properties: Property[68,78] kind="init"
            key: Identifier[68,71] name="foo"
            value: CallExpression[73,78]
              callee: Identifier[73,76] name="foo"
        value: Literal[83,84] value=0 raw="0"
  body[3]: ExpressionStatement[89,111]
    expression: ObjectExpression[90,109]
      properties: Property[92,107] computed kind="init"
        key: ArrayExpression[93,103]
          elements[0]: CallExpression[94,99]
            callee: Identifier[94,97] name="foo"
          elements[1]: Literal[101,102] value=2 raw="2"
        value: Literal[106,107] value=0 raw="0"
  body[4]: ExpressionStatement[112,150]
    expression: ObjectExpression[113,148]
      properties[0]: Property[115,136] computed kind="init"
        key: ObjectExpression[116,128]
          properties: Property[118,126] kind="init"
            key: Identifier[118,119] name="a"
            value: CallExpression[121,126]
              callee: Identifier[121,124] name="foo"
        value: CallExpression[131,136]
          callee: Identifier[131,134] name="foo"
      properties[1]: Property[138,146] kind="init"
        key: Identifier[138,139] name="b"
        value: CallExpression[141,146]
          callee: Identifier[141,144] name="foo"
  body[5]: ExpressionStatement[151,207]
    expression: ObjectExpression[152,205]
      properties[0]: Property[154,166] computed kind="init"
        key: Literal[155,158] value="k" raw="\"k\""
        value: CallExpression[161,166]
          callee: Identifier[161,164] name="foo"
      properties[1]: SpreadElement[168,203]
        argument: ObjectExpression[171,203]
          properties: Property[173,201] kind="get"
            key: Identifier[177,178] name="g"
            value: FunctionExpression[178,201]
              body: BlockStatement[181,201]
                body: ExpressionStatement[183,199]
                  expression: CallExpression[183,198]
                    callee: MemberExpression[183,191]
                      object: Identifier[183,186] name="log"
                      property: Identifier[187,191] name="push"
                    arguments: Literal[192,197] value="get" raw="\"get\""
  body[6]: VariableDeclaration[208,243] kind="var"
    declarations: VariableDeclarator[212,242]
      id: Identifier[212,216] name="kept"
      init: ObjectExpression[219,242]
        properties: Property[221,240] computed kind="init"
          key: ObjectExpression[222,236]
            properties: Property[224,234] kind="init"
              key: Identifier[224,227] name="foo"
              value: CallExpression[229,234]
                callee: Identifier[229,232] name="foo"
          value: Literal[239,240] value=0 raw="0"
  body[7]: ExpressionStatement[244,294]
    expression: CallExpression[244,293]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments[0]: CallExpression[256,266]
        callee: MemberExpression[256,264]
          object: Identifier[256,259] name="log"
          property: Identifier[260,264] name="join"
      arguments[1]: CallExpression[268,292]
        callee: MemberExpression[268,290]
          object: CallExpression[268,285]
            callee: MemberExpression[268,279]
              object: Identifier[268,274] name="Object"
              property: Identifier[275,279] name="keys"
            arguments: Identifier[280,284] name="kept"
          property: Identifier[286,290] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function foo() {
  log.push("foo");
  return 1;
}
({ [{ foo: foo() }]: 0 });
({ [[foo(), 2]]: 0 });
({ [{ a: foo() }]: foo(), b: foo() });
(
  {
    ["k"]: foo(),
    ...{
      get g() {
        log.push("get");
      },
    }
  }
);
var kept = { [{ foo: foo() }]: 0 };
console.log(log.join(), Object.keys(kept).join());
```

## prints {"mode":"minify"}: code

```
var log=[];function foo(){log.push("foo");return 1}({[{foo:foo()}]:0});({[[foo(),2]]:0});({[{a:foo()}]:foo(),b:foo()});({["k"]:foo(),...{get g(){log.push("get")}}});var kept={[{foo:foo()}]:0};console.log(log.join(),Object.keys(kept).join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var o=[];function f(){return o.push("foo"),1}({[{foo:f()}]:0}),{[[f(),2]]:0},{[{a:f()}]:f(),b:f()},f(),{...{get g(){o.push("get")}}};var e={[{foo:f()}]:0};console.log(o.join(),Object.keys(e).join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function foo(){return log.push("foo"),1}({[{foo:foo()}]:0}),{[[foo(),2]]:0},{[{a:foo()}]:foo(),b:foo()},foo(),{...{get g(){log.push("get")}}};var kept={[{foo:foo()}]:0};console.log(log.join(),Object.keys(kept).join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var log=[];function foo(){return log.push("foo"),1}({[{foo:foo()}]:0}),{[[foo(),2]]:0},{[{a:foo()}]:foo(),b:foo()},foo(),{...{get g(){log.push("get")}}};var kept={[{foo:foo()}]:0};console.log(log.join(),Object.keys(kept).join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function foo() {
	log.push("foo");
	return 1;
}
({ [{ foo: foo() }]: 0 });
({ [[foo(), 2]]: 0 });
({ [{ a: foo() }]: foo(), b: foo() });
({ ["k"]: foo(), ...{ get g() { log.push("get"); } } });
var kept = { [{ foo: foo() }]: 0 };
console.log(log.join(), Object.keys(kept).join());

```
