## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] const[10,15] name[16,21] =[22,23] [[24,25] ][25,26] ;[26,27] const[29,34] name[35,39] =[40,41] ([42,43] name[43,47] ,[47,48] name[49,54] )[54,55] =>[56,58] ([59,60] name[60,65] .[65,66] name[66,70] ([70,71] name[71,75] )[75,76] ,[76,77] name[78,83] )[83,84] ;[84,85] name[87,91] ([91,92] string[92,95|93,94]="a" ,[95,96] num[97,98] )[98,99] </>/<=/>=[100,101] name[102,106] ([106,107] string[107,110|108,109]="b" ,[110,111] num[112,113] )[113,114] ;[114,115] name[117,121] ([121,122] string[122,125|123,124]="c" ,[125,126] num[127,128] )[128,129] </>/<=/>=[130,132] num[133,134] ;[134,135] try[137,140] {[141,142] name[145,152] </>/<=/>=[153,155] num[156,157] ;[157,158] }[160,161] catch[162,167] ([168,169] name[169,174] )[174,175] {[176,177] name[180,185] .[185,186] name[186,190] ([190,191] name[191,196] .[196,197] name[197,201] )[201,202] ;[202,203] }[205,206] name[208,215] .[215,216] name[216,219] ([219,220] name[220,225] .[225,226] name[226,230] ([230,231] )[231,232] )[232,233] ;[233,234] }[235,236] )[236,237] ([237,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body: ExpressionStatement[0,240]
    expression: CallExpression[0,239]
      callee: ArrowFunctionExpression[1,236]
        body: BlockStatement[7,236]
          body[0]: VariableDeclaration[10,27] kind="const"
            declarations: VariableDeclarator[16,26]
              id: Identifier[16,21] name="calls"
              init: ArrayExpression[24,26]
          body[1]: VariableDeclaration[29,85] kind="const"
            declarations: VariableDeclarator[35,84]
              id: Identifier[35,39] name="read"
              init: ArrowFunctionExpression[42,84] expression
                params[0]: Identifier[43,47] name="name"
                params[1]: Identifier[49,54] name="value"
                body: SequenceExpression[60,83]
                  expressions[0]: CallExpression[60,76]
                    callee: MemberExpression[60,70]
                      object: Identifier[60,65] name="calls"
                      property: Identifier[66,70] name="push"
                    arguments: Identifier[71,75] name="name"
                  expressions[1]: Identifier[78,83] name="value"
          body[2]: ExpressionStatement[87,115]
            expression: BinaryExpression[87,114] operator="<"
              left: CallExpression[87,99]
                callee: Identifier[87,91] name="read"
                arguments[0]: Literal[92,95] value="a" raw="\"a\""
                arguments[1]: Literal[97,98] value=1 raw="1"
              right: CallExpression[102,114]
                callee: Identifier[102,106] name="read"
                arguments[0]: Literal[107,110] value="b" raw="\"b\""
                arguments[1]: Literal[112,113] value=2 raw="2"
          body[3]: ExpressionStatement[117,135]
            expression: BinaryExpression[117,134] operator=">="
              left: CallExpression[117,129]
                callee: Identifier[117,121] name="read"
                arguments[0]: Literal[122,125] value="c" raw="\"c\""
                arguments[1]: Literal[127,128] value=3 raw="3"
              right: Literal[133,134] value=4 raw="4"
          body[4]: TryStatement[137,206]
            block: BlockStatement[141,161]
              body: ExpressionStatement[145,158]
                expression: BinaryExpression[145,157] operator="<="
                  left: Identifier[145,152] name="missing"
                  right: Literal[156,157] value=1 raw="1"
            handler: CatchClause[162,206]
              param: Identifier[169,174] name="error"
              body: BlockStatement[176,206]
                body: ExpressionStatement[180,203]
                  expression: CallExpression[180,202]
                    callee: MemberExpression[180,190]
                      object: Identifier[180,185] name="calls"
                      property: Identifier[186,190] name="push"
                    arguments: MemberExpression[191,201]
                      object: Identifier[191,196] name="error"
                      property: Identifier[197,201] name="name"
          body[5]: ExpressionStatement[208,234]
            expression: CallExpression[208,233]
              callee: MemberExpression[208,219]
                object: Identifier[208,215] name="console"
                property: Identifier[216,219] name="log"
              arguments: CallExpression[220,232]
                callee: MemberExpression[220,230]
                  object: Identifier[220,225] name="calls"
                  property: Identifier[226,230] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    const calls = [];
    const read = (name, value) => (calls.push(name), value);
    read("a", 1) < read("b", 2);
    read("c", 3) >= 4;
    try {
      missing <= 1;
    } catch (error) {
      calls.push(error.name);
    }
    console.log(calls.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{const calls=[];const read=(name,value)=>(calls.push(name),value);read("a",1)<read("b",2);read("c",3)>=4;try{missing<=1}catch(error){calls.push(error.name)}console.log(calls.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{let calls=[],read=(name,value)=>(calls.push(name),value);read("a",1)<read("b",2),read("c",3)>=4;try{missing<=1}catch(error){calls.push(error.name)}console.log(calls.join())}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
{let calls=[],read=(name,value)=>(calls.push(name),value);read(`a`,1)<read(`b`,2),read(`c`,3)>=4;try{missing<=1}catch(error){calls.push(error.name)}console.log(calls.join())}
```

## prints {"mode":"copy"}: code

```
(() => {
	const calls = [];
	const read = (name, value) => (calls.push(name), value);
	read("a", 1) < read("b", 2);
	read("c", 3) >= 4;
	try {
		missing <= 1;
	} catch (error) {
		calls.push(error.name);
	}
	console.log(calls.join());
})();

```
