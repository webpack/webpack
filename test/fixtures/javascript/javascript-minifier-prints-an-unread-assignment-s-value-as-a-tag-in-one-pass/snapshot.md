## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] ;[20,21] return[22,28] ([29,30] name[30,31] =[32,33] num[34,35] )[35,36] `[36,37] template[37,38] `[38,39] ;[39,40] }[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] var[58,61] name[62,63] ;[63,64] return[65,71] ([72,73] name[73,74] =[75,76] num[77,80] )[80,81] `[81,82] template[82,83] `[83,84] ;[84,85] }[86,87] function[88,96] name[97,98] ([98,99] )[99,100] {[101,102] var[103,106] name[107,108] ;[108,109] return[110,116] ([117,118] name[118,119] =[120,121] string[122,125|123,124]="s" )[125,126] `[126,127] template[127,128] `[128,129] ;[129,130] }[131,132] function[133,141] name[142,143] ([143,144] )[144,145] {[146,147] var[148,151] name[152,153] ;[153,154] return[155,161] ([162,163] name[163,164] =[165,166] [[167,168] ][168,169] )[169,170] `[170,171] template[171,172] `[172,173] ;[173,174] }[175,176] function[177,185] name[186,187] ([187,188] )[188,189] {[190,191] var[192,195] name[196,197] ;[197,198] name[199,200] ([200,201] ([201,202] name[202,203] =[204,205] num[206,209] )[209,210] `[210,211] template[211,212] `[212,213] )[213,214] ;[214,215] }[216,217] function[218,226] name[227,228] ([228,229] )[229,230] {[231,232] }[232,233] comment[234,296|236,296|234,236]// function[297,305] name[306,307] ([307,308] )[308,309] {[310,311] var[312,315] name[316,317] ;[317,318] return[319,325] ([326,327] name[327,328] =[329,330] +/-[331,332] num[332,333] )[333,334] `[334,335] template[335,336] `[336,337] ;[337,338] }[339,340] comment[341,417|343,417|341,343]// function[418,426] name[427,428] ([428,429] name[429,430] )[430,431] {[432,433] var[434,437] name[438,439] ;[439,440] return[441,447] ([448,449] name[449,450] =[451,452] name[453,454] .[454,455] name[455,456] )[456,457] `[457,458] template[458,459] `[459,460] ;[460,461] }[462,463] [[464,465] name[465,466] ,[466,467] name[468,469] ,[469,470] name[471,472] ,[472,473] name[474,475] ,[475,476] name[477,478] ,[478,479] name[480,481] ][481,482] .[482,483] name[483,490] ([490,491] function[491,499] ([500,501] name[501,502] )[502,503] {[504,505] try[507,510] {[511,512] name[515,516] ([516,517] )[517,518] ;[518,519] }[521,522] catch[523,528] ([529,530] name[530,533] )[533,534] {[535,536] name[539,546] .[546,547] name[547,550] ([550,551] name[551,552] .[552,553] name[553,557] ,[557,558] name[559,562] .[562,563] name[563,574] .[574,575] name[575,579] )[579,580] ;[580,581] }[583,584] }[585,586] )[586,587] ;[587,588] name[589,596] .[596,597] name[597,600] ([600,601] name[601,602] ([602,603] {[603,604] name[605,606] :[606,607] function[608,616] ([617,618] )[618,619] {[620,621] return[622,628] this[629,633] ==/!=/===/!==[634,637] name[638,647] ||[648,650] this[651,655] ==/!=/===/!==[656,659] name[660,670] ;[670,671] }[672,673] }[674,675] )[675,676] )[676,677] ;[677,678] end=679
```

## parses: tree

```
Program[0,679] sourceType="module"
  body[0]: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,42]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="t"
      body[1]: ReturnStatement[22,40]
        argument: TaggedTemplateExpression[29,39]
          tag: AssignmentExpression[30,35] operator="="
            left: Identifier[30,31] name="t"
            right: Literal[34,35] value=2 raw="2"
          quasi: TemplateLiteral[36,39]
            quasis: TemplateElement[37,38] value={"raw":"x","cooked":"x"} tail
  body[1]: FunctionDeclaration[43,87]
    id: Identifier[52,53] name="b"
    body: BlockStatement[56,87]
      body[0]: VariableDeclaration[58,64] kind="var"
        declarations: VariableDeclarator[62,63]
          id: Identifier[62,63] name="t"
      body[1]: ReturnStatement[65,85]
        argument: TaggedTemplateExpression[72,84]
          tag: AssignmentExpression[73,80] operator="="
            left: Identifier[73,74] name="t"
            right: Literal[77,80] value=1.5 raw="1.5"
          quasi: TemplateLiteral[81,84]
            quasis: TemplateElement[82,83] value={"raw":"x","cooked":"x"} tail
  body[2]: FunctionDeclaration[88,132]
    id: Identifier[97,98] name="c"
    body: BlockStatement[101,132]
      body[0]: VariableDeclaration[103,109] kind="var"
        declarations: VariableDeclarator[107,108]
          id: Identifier[107,108] name="t"
      body[1]: ReturnStatement[110,130]
        argument: TaggedTemplateExpression[117,129]
          tag: AssignmentExpression[118,125] operator="="
            left: Identifier[118,119] name="t"
            right: Literal[122,125] value="s" raw="\"s\""
          quasi: TemplateLiteral[126,129]
            quasis: TemplateElement[127,128] value={"raw":"x","cooked":"x"} tail
  body[3]: FunctionDeclaration[133,176]
    id: Identifier[142,143] name="d"
    body: BlockStatement[146,176]
      body[0]: VariableDeclaration[148,154] kind="var"
        declarations: VariableDeclarator[152,153]
          id: Identifier[152,153] name="t"
      body[1]: ReturnStatement[155,174]
        argument: TaggedTemplateExpression[162,173]
          tag: AssignmentExpression[163,169] operator="="
            left: Identifier[163,164] name="t"
            right: ArrayExpression[167,169]
          quasi: TemplateLiteral[170,173]
            quasis: TemplateElement[171,172] value={"raw":"x","cooked":"x"} tail
  body[4]: FunctionDeclaration[177,217]
    id: Identifier[186,187] name="e"
    body: BlockStatement[190,217]
      body[0]: VariableDeclaration[192,198] kind="var"
        declarations: VariableDeclarator[196,197]
          id: Identifier[196,197] name="t"
      body[1]: ExpressionStatement[199,215]
        expression: CallExpression[199,214]
          callee: Identifier[199,200] name="g"
          arguments: TaggedTemplateExpression[201,213]
            tag: AssignmentExpression[202,209] operator="="
              left: Identifier[202,203] name="t"
              right: Literal[206,209] value=0.5 raw="0.5"
            quasi: TemplateLiteral[210,213]
              quasis: TemplateElement[211,212] value={"raw":"x","cooked":"x"} tail
  body[5]: FunctionDeclaration[218,233]
    id: Identifier[227,228] name="g"
    body: BlockStatement[231,233]
  body[6]: FunctionDeclaration[297,340]
    id: Identifier[306,307] name="h"
    body: BlockStatement[310,340]
      body[0]: VariableDeclaration[312,318] kind="var"
        declarations: VariableDeclarator[316,317]
          id: Identifier[316,317] name="t"
      body[1]: ReturnStatement[319,338]
        argument: TaggedTemplateExpression[326,337]
          tag: AssignmentExpression[327,333] operator="="
            left: Identifier[327,328] name="t"
            right: UnaryExpression[331,333] prefix operator="-"
              argument: Literal[332,333] value=2 raw="2"
          quasi: TemplateLiteral[334,337]
            quasis: TemplateElement[335,336] value={"raw":"x","cooked":"x"} tail
  body[7]: FunctionDeclaration[418,463]
    id: Identifier[427,428] name="k"
    params: Identifier[429,430] name="o"
    body: BlockStatement[432,463]
      body[0]: VariableDeclaration[434,440] kind="var"
        declarations: VariableDeclarator[438,439]
          id: Identifier[438,439] name="t"
      body[1]: ReturnStatement[441,461]
        argument: TaggedTemplateExpression[448,460]
          tag: AssignmentExpression[449,456] operator="="
            left: Identifier[449,450] name="t"
            right: MemberExpression[453,456]
              object: Identifier[453,454] name="o"
              property: Identifier[455,456] name="f"
          quasi: TemplateLiteral[457,460]
            quasis: TemplateElement[458,459] value={"raw":"x","cooked":"x"} tail
  body[8]: ExpressionStatement[464,588]
    expression: CallExpression[464,587]
      callee: MemberExpression[464,490]
        object: ArrayExpression[464,482]
          elements[0]: Identifier[465,466] name="a"
          elements[1]: Identifier[468,469] name="b"
          elements[2]: Identifier[471,472] name="c"
          elements[3]: Identifier[474,475] name="d"
          elements[4]: Identifier[477,478] name="e"
          elements[5]: Identifier[480,481] name="h"
        property: Identifier[483,490] name="forEach"
      arguments: FunctionExpression[491,586]
        params: Identifier[501,502] name="f"
        body: BlockStatement[504,586]
          body: TryStatement[507,584]
            block: BlockStatement[511,522]
              body: ExpressionStatement[515,519]
                expression: CallExpression[515,518]
                  callee: Identifier[515,516] name="f"
            handler: CatchClause[523,584]
              param: Identifier[530,533] name="err"
              body: BlockStatement[535,584]
                body: ExpressionStatement[539,581]
                  expression: CallExpression[539,580]
                    callee: MemberExpression[539,550]
                      object: Identifier[539,546] name="console"
                      property: Identifier[547,550] name="log"
                    arguments[0]: MemberExpression[551,557]
                      object: Identifier[551,552] name="f"
                      property: Identifier[553,557] name="name"
                    arguments[1]: MemberExpression[559,579]
                      object: MemberExpression[559,574]
                        object: Identifier[559,562] name="err"
                        property: Identifier[563,574] name="constructor"
                      property: Identifier[575,579] name="name"
  body[9]: ExpressionStatement[589,678]
    expression: CallExpression[589,677]
      callee: MemberExpression[589,600]
        object: Identifier[589,596] name="console"
        property: Identifier[597,600] name="log"
      arguments: CallExpression[601,676]
        callee: Identifier[601,602] name="k"
        arguments: ObjectExpression[603,675]
          properties: Property[605,673] kind="init"
            key: Identifier[605,606] name="f"
            value: FunctionExpression[608,673]
              body: BlockStatement[620,673]
                body: ReturnStatement[622,671]
                  argument: LogicalExpression[629,670] operator="||"
                    left: BinaryExpression[629,647] operator="==="
                      left: ThisExpression[629,633]
                      right: Identifier[638,647] name="undefined"
                    right: BinaryExpression[651,670] operator="==="
                      left: ThisExpression[651,655]
                      right: Identifier[660,670] name="globalThis"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var t;
  return (t = 2)`x`;
}
function b() {
  var t;
  return (t = 1.5)`x`;
}
function c() {
  var t;
  return (t = "s")`x`;
}
function d() {
  var t;
  return (t = [])`x`;
}
function e() {
  var t;
  g((t = .5)`x`);
}
function g() {}
function h() {
  var t;
  return (t = -2)`x`;
}
function k(o) {
  var t;
  return (t = o.f)`x`;
}
[a, b, c, d, e, h].forEach(
  function(f) {
    try {
      f();
    } catch (err) {
      console.log(f.name, err.constructor.name);
    }
  }
);
console.log(
  k(
    {
      f: function() {
        return this === undefined || this === globalThis;
      }
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function a(){var t;return(t=2)`x`}function b(){var t;return(t=1.5)`x`}function c(){var t;return(t="s")`x`}function d(){var t;return(t=[])`x`}function e(){var t;g((t=.5)`x`)}function g(){}function h(){var t;return(t=-2)`x`}function k(o){var t;return(t=o.f)`x`}[a,b,c,d,e,h].forEach(function(f){try{f()}catch(err){console.log(f.name,err.constructor.name)}});console.log(k({f:function(){return this===undefined||this===globalThis}}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function a(){return 2`x`}function b(){return 1.5`x`}function c(){return"s"`x`}function d(){return[]`x`}function e(){g(.5`x`)}function g(){}function h(){return(-2)`x`}function k(o){return(0,o.f)`x`}[a,b,c,d,e,h].forEach(function(f){try{f()}catch(err){console.log(f.name,err.constructor.name)}}),console.log(k({f:function(){return this===void 0||this===globalThis}}));
```

## prints {"mode":"copy"}: code

```
function a() { var t; return (t = 2)`x`; }
function b() { var t; return (t = 1.5)`x`; }
function c() { var t; return (t = "s")`x`; }
function d() { var t; return (t = [])`x`; }
function e() { var t; g((t = 0.5)`x`); }
function g() {}
// A negative number stays wrapped: `-2` is no tag of its own.
function h() { var t; return (t = -2)`x`; }
// A member prints as `(0,t.f)`: bare, its object would be the tag's `this`.
function k(o) { var t; return (t = o.f)`x`; }
[a, b, c, d, e, h].forEach(function (f) {
	try {
		f();
	} catch (err) {
		console.log(f.name, err.constructor.name);
	}
});
console.log(k({ f: function () { return this === undefined || this === globalThis; } }));

```
