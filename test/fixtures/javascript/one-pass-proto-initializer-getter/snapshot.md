## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] ([14,15] {[15,16] name[18,27] :[27,28] {[29,30] name[33,36] name[37,38] ([38,39] )[39,40] {[41,42] name[46,50] ++/--[50,52] ;[52,53] return[57,63] num[64,65] ;[65,66] }[69,70] }[72,73] }[74,75] )[75,76] ?.[76,78] name[78,79] ;[79,80] ([81,82] {[82,83] name[85,94] :[94,95] {[96,97] name[100,103] name[104,105] ([105,106] )[106,107] {[108,109] name[113,117] ++/--[117,119] ;[119,120] return[124,130] num[131,132] ;[132,133] }[136,137] }[139,140] }[141,142] )[142,143] .[143,144] name[144,145] ;[145,146] ([147,148] {[148,149] string[150,161|151,160]="__proto__" :[161,162] {[163,164] name[165,168] name[169,170] ([170,171] )[171,172] {[173,174] name[175,179] ++/--[179,181] ;[181,182] return[183,189] num[190,191] ;[191,192] }[193,194] }[195,196] }[197,198] )[198,199] .[199,200] name[200,201] ;[201,202] ([203,204] {[204,205] name[206,215] :[215,216] null[217,221] ,[221,222] name[223,224] :[224,225] num[226,227] }[228,229] )[229,230] ?.[230,232] name[232,233] ;[233,234] ([235,236] {[236,237] name[238,239] :[239,240] num[241,242] }[243,244] )[244,245] .[245,246] name[246,247] ;[247,248] try[249,252] {[253,254] ([256,257] {[257,258] name[261,270] :[270,271] {[272,273] name[277,280] name[281,282] ([282,283] )[283,284] {[285,286] throw[291,296] new[297,300] name[301,306] ([306,307] string[307,315|308,314]="thrown" )[315,316] ;[316,317] }[321,322] }[325,326] }[328,329] )[329,330] ?.[330,332] name[332,333] ;[333,334] }[335,336] catch[337,342] ([343,344] name[344,345] )[345,346] {[347,348] name[350,357] .[357,358] name[358,361] ([361,362] name[362,363] .[363,364] name[364,371] )[371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,392] )[392,393] ;[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="hits"
      init: Literal[11,12] value=0 raw="0"
  body[1]: ExpressionStatement[14,80]
    expression: ChainExpression[14,79]
      expression: MemberExpression[14,79] optional
        object: ObjectExpression[15,75]
          properties: Property[18,73] kind="init"
            key: Identifier[18,27] name="__proto__"
            value: ObjectExpression[29,73]
              properties: Property[33,70] kind="get"
                key: Identifier[37,38] name="x"
                value: FunctionExpression[38,70]
                  body: BlockStatement[41,70]
                    body[0]: ExpressionStatement[46,53]
                      expression: UpdateExpression[46,52] operator="++"
                        argument: Identifier[46,50] name="hits"
                    body[1]: ReturnStatement[57,66]
                      argument: Literal[64,65] value=1 raw="1"
        property: Identifier[78,79] name="x"
  body[2]: ExpressionStatement[81,146]
    expression: MemberExpression[81,145]
      object: ObjectExpression[82,142]
        properties: Property[85,140] kind="init"
          key: Identifier[85,94] name="__proto__"
          value: ObjectExpression[96,140]
            properties: Property[100,137] kind="get"
              key: Identifier[104,105] name="y"
              value: FunctionExpression[105,137]
                body: BlockStatement[108,137]
                  body[0]: ExpressionStatement[113,120]
                    expression: UpdateExpression[113,119] operator="++"
                      argument: Identifier[113,117] name="hits"
                  body[1]: ReturnStatement[124,133]
                    argument: Literal[131,132] value=1 raw="1"
      property: Identifier[144,145] name="y"
  body[3]: ExpressionStatement[147,202]
    expression: MemberExpression[147,201]
      object: ObjectExpression[148,198]
        properties: Property[150,196] kind="init"
          key: Literal[150,161] value="__proto__" raw="\"__proto__\""
          value: ObjectExpression[163,196]
            properties: Property[165,194] kind="get"
              key: Identifier[169,170] name="z"
              value: FunctionExpression[170,194]
                body: BlockStatement[173,194]
                  body[0]: ExpressionStatement[175,182]
                    expression: UpdateExpression[175,181] operator="++"
                      argument: Identifier[175,179] name="hits"
                  body[1]: ReturnStatement[183,192]
                    argument: Literal[190,191] value=1 raw="1"
      property: Identifier[200,201] name="z"
  body[4]: ExpressionStatement[203,234]
    expression: ChainExpression[203,233]
      expression: MemberExpression[203,233] optional
        object: ObjectExpression[204,229]
          properties[0]: Property[206,221] kind="init"
            key: Identifier[206,215] name="__proto__"
            value: Literal[217,221] raw="null"
          properties[1]: Property[223,227] kind="init"
            key: Identifier[223,224] name="a"
            value: Literal[226,227] value=1 raw="1"
        property: Identifier[232,233] name="a"
  body[5]: ExpressionStatement[235,248]
    expression: MemberExpression[235,247]
      object: ObjectExpression[236,244]
        properties: Property[238,242] kind="init"
          key: Identifier[238,239] name="a"
          value: Literal[241,242] value=1 raw="1"
      property: Identifier[246,247] name="a"
  body[6]: TryStatement[249,375]
    block: BlockStatement[253,336]
      body: ExpressionStatement[256,334]
        expression: ChainExpression[256,333]
          expression: MemberExpression[256,333] optional
            object: ObjectExpression[257,329]
              properties: Property[261,326] kind="init"
                key: Identifier[261,270] name="__proto__"
                value: ObjectExpression[272,326]
                  properties: Property[277,322] kind="get"
                    key: Identifier[281,282] name="t"
                    value: FunctionExpression[282,322]
                      body: BlockStatement[285,322]
                        body: ThrowStatement[291,317]
                          argument: NewExpression[297,316]
                            callee: Identifier[301,306] name="Error"
                            arguments: Literal[307,315] value="thrown" raw="\"thrown\""
            property: Identifier[332,333] name="t"
    handler: CatchClause[337,375]
      param: Identifier[344,345] name="e"
      body: BlockStatement[347,375]
        body: ExpressionStatement[350,373]
          expression: CallExpression[350,372]
            callee: MemberExpression[350,361]
              object: Identifier[350,357] name="console"
              property: Identifier[358,361] name="log"
            arguments: MemberExpression[362,371]
              object: Identifier[362,363] name="e"
              property: Identifier[364,371] name="message"
  body[7]: ExpressionStatement[376,394]
    expression: CallExpression[376,393]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: Identifier[388,392] name="hits"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
(
  {
    __proto__: {
      get x() {
        hits++;
        return 1;
      },
    }
  }
)?.x;
(
  {
    __proto__: {
      get y() {
        hits++;
        return 1;
      },
    }
  }
).y;
(
  {
    __proto__: {
      get z() {
        hits++;
        return 1;
      },
    }
  }
).z;
({ __proto__: null, a: 1 })?.a;
({ a: 1 }).a;
try {
  (
    {
      __proto__: {
        get t() {
          throw new Error("thrown");
        },
      }
    }
  )?.t;
} catch (e) {
  console.log(e.message);
}
console.log(hits);
```

## prints {"mode":"minify"}: code

```
var hits=0;({__proto__:{get x(){hits++;return 1}}})?.x;({__proto__:{get y(){hits++;return 1}}}).y;({__proto__:{get z(){hits++;return 1}}}).z;({__proto__:null,a:1})?.a;({a:1}).a;try{({__proto__:{get t(){throw new Error("thrown")}}})?.t}catch(e){console.log(e.message)}console.log(hits);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var hits=0;({__proto__:{get x(){return hits++,1}}}).x;({__proto__:{get y(){return hits++,1}}}).y;({__proto__:{get z(){return hits++,1}}}).z;try{({__proto__:{get t(){throw Error("thrown")}}}).t}catch(e){console.log(e.message)}console.log(hits);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;({__proto__:{get x(){return hits++,1}}}).x;({__proto__:{get y(){return hits++,1}}}).y;({__proto__:{get z(){return hits++,1}}}).z;try{({__proto__:{get t(){throw Error("thrown")}}}).t}catch(e){console.log(e.message)}console.log(hits);
```

## prints {"mode":"copy"}: code

```
var hits = 0;
({
	__proto__: {
		get x() {
			hits++;
			return 1;
		}
	}
})?.x;
({
	__proto__: {
		get y() {
			hits++;
			return 1;
		}
	}
}).y;
({ "__proto__": { get z() { hits++; return 1; } } }).z;
({ __proto__: null, a: 1 })?.a;
({ a: 1 }).a;
try {
	({
		__proto__: {
			get t() {
				throw new Error("thrown");
			}
		}
	})?.t;
} catch (e) {
	console.log(e.message);
}
console.log(hits);

```
