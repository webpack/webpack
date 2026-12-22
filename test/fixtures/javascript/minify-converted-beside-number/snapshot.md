## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] num[14,15] ,[15,16] string[17,20|18,19]="4" ,[20,21] {[22,23] name[24,31] :[31,32] function[33,41] ([42,43] )[43,44] {[45,46] return[47,53] num[54,55] ;[55,56] }[57,58] }[59,60] ,[60,61] null[62,66] ,[66,67] name[68,77] ][77,78] ;[78,79] for[80,83] ([84,85] var[85,88] name[89,90] =[91,92] num[93,94] ;[94,95] name[96,97] </>/<=/>=[98,99] name[100,106] .[106,107] name[107,113] ;[113,114] name[115,116] ++/--[116,118] )[118,119] {[120,121] var[123,126] name[127,128] =[129,130] name[131,137] [[137,138] name[138,139] ][139,140] ;[140,141] name[143,150] .[150,151] name[151,154] ([154,155] name[155,156] *[157,158] num[159,160] *[161,162] num[163,164] ,[164,165] num[166,167] +/-[168,169] name[170,171] *[172,173] num[174,175] ,[175,176] ([177,178] name[178,179] /[180,181] num[182,183] )[183,184] %[185,186] num[187,188] ,[188,189] name[190,191] *[192,193] num[194,195] +/-[196,197] num[198,199] ,[199,200] ([201,202] name[202,203] *[204,205] num[206,207] )[207,208] **[209,211] num[212,213] )[213,214] ;[214,215] }[216,217] try[218,221] {[222,223] var[225,228] name[229,232] =[233,234] num[235,237]=2n ;[237,238] name[240,247] .[247,248] name[248,251] ([251,252] name[252,255] *[256,257] num[258,259] *[260,261] num[262,263] )[263,264] ;[264,265] }[266,267] catch[268,273] ([274,275] name[275,280] )[280,281] {[282,283] name[285,292] .[292,293] name[293,296] ([296,297] name[297,302] .[302,303] name[303,314] .[314,315] name[315,319] )[319,320] ;[320,321] }[322,323] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: VariableDeclaration[0,79] kind="var"
    declarations: VariableDeclarator[4,78]
      id: Identifier[4,10] name="values"
      init: ArrayExpression[13,78]
        elements[0]: Literal[14,15] value=3 raw="3"
        elements[1]: Literal[17,20] value="4" raw="\"4\""
        elements[2]: ObjectExpression[22,60]
          properties: Property[24,58] kind="init"
            key: Identifier[24,31] name="valueOf"
            value: FunctionExpression[33,58]
              body: BlockStatement[45,58]
                body: ReturnStatement[47,56]
                  argument: Literal[54,55] value=5 raw="5"
        elements[3]: Literal[62,66] raw="null"
        elements[4]: Identifier[68,77] name="undefined"
  body[1]: ForStatement[80,217]
    init: VariableDeclaration[85,94] kind="var"
      declarations: VariableDeclarator[89,94]
        id: Identifier[89,90] name="i"
        init: Literal[93,94] value=0 raw="0"
    test: BinaryExpression[96,113] operator="<"
      left: Identifier[96,97] name="i"
      right: MemberExpression[100,113]
        object: Identifier[100,106] name="values"
        property: Identifier[107,113] name="length"
    update: UpdateExpression[115,118] operator="++"
      argument: Identifier[115,116] name="i"
    body: BlockStatement[120,217]
      body[0]: VariableDeclaration[123,141] kind="var"
        declarations: VariableDeclarator[127,140]
          id: Identifier[127,128] name="x"
          init: MemberExpression[131,140] computed
            object: Identifier[131,137] name="values"
            property: Identifier[138,139] name="i"
      body[1]: ExpressionStatement[143,215]
        expression: CallExpression[143,214]
          callee: MemberExpression[143,154]
            object: Identifier[143,150] name="console"
            property: Identifier[151,154] name="log"
          arguments[0]: BinaryExpression[155,164] operator="*"
            left: BinaryExpression[155,160] operator="*"
              left: Identifier[155,156] name="x"
              right: Literal[159,160] value=1 raw="1"
            right: Literal[163,164] value=2 raw="2"
          arguments[1]: BinaryExpression[166,175] operator="-"
            left: Literal[166,167] value=2 raw="2"
            right: BinaryExpression[170,175] operator="*"
              left: Identifier[170,171] name="x"
              right: Literal[174,175] value=1 raw="1"
          arguments[2]: BinaryExpression[177,188] operator="%"
            left: BinaryExpression[178,183] operator="/"
              left: Identifier[178,179] name="x"
              right: Literal[182,183] value=1 raw="1"
            right: Literal[187,188] value=3 raw="3"
          arguments[3]: BinaryExpression[190,199] operator="+"
            left: BinaryExpression[190,195] operator="*"
              left: Identifier[190,191] name="x"
              right: Literal[194,195] value=1 raw="1"
            right: Literal[198,199] value=2 raw="2"
          arguments[4]: BinaryExpression[201,213] operator="**"
            left: BinaryExpression[202,207] operator="*"
              left: Identifier[202,203] name="x"
              right: Literal[206,207] value=1 raw="1"
            right: Literal[212,213] value=2 raw="2"
  body[2]: TryStatement[218,323]
    block: BlockStatement[222,267]
      body[0]: VariableDeclaration[225,238] kind="var"
        declarations: VariableDeclarator[229,237]
          id: Identifier[229,232] name="big"
          init: Literal[235,237] value=2n raw="2n"
      body[1]: ExpressionStatement[240,265]
        expression: CallExpression[240,264]
          callee: MemberExpression[240,251]
            object: Identifier[240,247] name="console"
            property: Identifier[248,251] name="log"
          arguments: BinaryExpression[252,263] operator="*"
            left: BinaryExpression[252,259] operator="*"
              left: Identifier[252,255] name="big"
              right: Literal[258,259] value=1 raw="1"
            right: Literal[262,263] value=2 raw="2"
    handler: CatchClause[268,323]
      param: Identifier[275,280] name="error"
      body: BlockStatement[282,323]
        body: ExpressionStatement[285,321]
          expression: CallExpression[285,320]
            callee: MemberExpression[285,296]
              object: Identifier[285,292] name="console"
              property: Identifier[293,296] name="log"
            arguments: MemberExpression[297,319]
              object: MemberExpression[297,314]
                object: Identifier[297,302] name="error"
                property: Identifier[303,314] name="constructor"
              property: Identifier[315,319] name="name"
```

## prints {"mode":"beautify"}: code

```
var values = [
  3,
  "4",
  {
    valueOf: function () {
      return 5;
    },
  },
  null,
  undefined
];
for (var i = 0; i < values.length; i++) {
  var x = values[i];
  console.log(x * 1 * 2, 2 - x * 1, x / 1 % 3, x * 1 + 2, (x * 1) ** 2);
}
try {
  var big = 2n;
  console.log(big * 1 * 2);
} catch (error) {
  console.log(error.constructor.name);
}
```

## prints {"mode":"minify"}: code

```
var values=[3,"4",{valueOf:function(){return 5}},null,undefined];for(var i=0;i<values.length;i++){var x=values[i];console.log(x*1*2,2-x*1,x/1%3,x*1+2,(x*1)**2)}try{var big=2n;console.log(big*1*2)}catch(error){console.log(error.constructor.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
for(var values=[3,"4",{valueOf:function(){return 5}},null,void 0],i=0;i<values.length;i++){var x=values[i];console.log(x*1*2,2-x*1,x/1%3,x*1+2,(x*1)**2)}try{var big=2n;console.log(big*2)}catch(error){console.log(error.constructor.name)}
```

## prints {"mode":"copy"}: code

```
var values = [3, "4", { valueOf: function () { return 5; } }, null, undefined];
for (var i = 0; i < values.length; i++) {
	var x = values[i];
	console.log(x * 1 * 2, 2 - x * 1, (x / 1) % 3, x * 1 + 2, (x * 1) ** 2);
}
try {
	var big = 2n;
	console.log(big * 1 * 2);
} catch (error) {
	console.log(error.constructor.name);
}

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
for(var r=[3,"4",{valueOf:function(){return 5}},null,void 0],o=0;o<r.length;o++){var e=r[o];console.log(e*1*2,2-e*1,e/1%3,e*1+2,(e*1)**2)}try{console.log(2n*1*2)}catch(r){console.log(r.constructor.name)}
```
