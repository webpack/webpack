## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] [[11,12] ][12,13] ;[13,14] while[15,20] ([21,22] [[22,23] void[23,27] function[28,36] ([37,38] )[38,39] {[40,41] name[42,46] .[46,47] name[47,51] ([51,52] num[52,53] )[53,54] ;[54,55] }[56,57] ([57,58] )[58,59] ][59,60] &&[61,63] num[64,65] )[65,66] ;[66,67] for[68,71] ([72,73] ;[73,74] {[75,76] name[77,78] :[78,79] void[80,84] function[85,93] ([94,95] )[95,96] {[97,98] name[99,103] .[103,104] name[104,108] ([108,109] num[109,110] )[110,111] ;[111,112] }[113,114] ([114,115] )[115,116] ,[116,117] name[118,119] :[119,120] name[121,125] .[125,126] name[126,130] ([130,131] num[131,132] )[132,133] }[134,135] &&[136,138] num[139,140] ;[140,141] )[142,143] ;[143,144] name[145,152] .[152,153] name[153,156] ([156,157] name[157,161] )[161,162] ;[162,163] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[11,13]
  body[1]: WhileStatement[15,67]
    test: LogicalExpression[22,65] operator="&&"
      left: ArrayExpression[22,60]
        elements: UnaryExpression[23,59] prefix operator="void"
          argument: CallExpression[28,59]
            callee: FunctionExpression[28,57]
              body: BlockStatement[40,57]
                body: ExpressionStatement[42,55]
                  expression: CallExpression[42,54]
                    callee: MemberExpression[42,51]
                      object: Identifier[42,46] name="seen"
                      property: Identifier[47,51] name="push"
                    arguments: Literal[52,53] value=1 raw="1"
      right: Literal[64,65] value=0 raw="0"
    body: EmptyStatement[66,67]
  body[2]: ForStatement[68,144]
    test: LogicalExpression[75,140] operator="&&"
      left: ObjectExpression[75,135]
        properties[0]: Property[77,116] kind="init"
          key: Identifier[77,78] name="a"
          value: UnaryExpression[80,116] prefix operator="void"
            argument: CallExpression[85,116]
              callee: FunctionExpression[85,114]
                body: BlockStatement[97,114]
                  body: ExpressionStatement[99,112]
                    expression: CallExpression[99,111]
                      callee: MemberExpression[99,108]
                        object: Identifier[99,103] name="seen"
                        property: Identifier[104,108] name="push"
                      arguments: Literal[109,110] value=2 raw="2"
        properties[1]: Property[118,133] kind="init"
          key: Identifier[118,119] name="b"
          value: CallExpression[121,133]
            callee: MemberExpression[121,130]
              object: Identifier[121,125] name="seen"
              property: Identifier[126,130] name="push"
            arguments: Literal[131,132] value=3 raw="3"
      right: Literal[139,140] value=0 raw="0"
    body: EmptyStatement[143,144]
  body[3]: ExpressionStatement[145,163]
    expression: CallExpression[145,162]
      callee: MemberExpression[145,156]
        object: Identifier[145,152] name="console"
        property: Identifier[153,156] name="log"
      arguments: Identifier[157,161] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
while (
  [
      void function () {
        seen.push(1);
      }()
    ] &&
    0
) ;
for (
  ;{
      a: void function () {
        seen.push(2);
      }(),
      b: seen.push(3),
    } &&
    0;
) ;
console.log(seen);
```

## prints {"mode":"minify"}: code

```
var seen=[];while([void function(){seen.push(1)}()]&&0);for(;{a:void function(){seen.push(2)}(),b:seen.push(3)}&&0;);console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];(function(){seen.push(1)}()),(function(){seen.push(2)}()),seen.push(3),console.log(seen);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var seen=[];(function(){seen.push(1)}()),(function(){seen.push(2)}()),seen.push(3),console.log(seen);
```

## prints {"mode":"copy"}: code

```
var seen = [];
while ([void function () { seen.push(1); }()] && 0);
for (; { a: void function () { seen.push(2); }(), b: seen.push(3) } && 0; );
console.log(seen);

```
