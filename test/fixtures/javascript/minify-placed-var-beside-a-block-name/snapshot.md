## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ][13,14] ;[14,15] const[16,21] name[22,26] =[27,28] ([29,30] name[30,35] )[35,36] =>[37,39] ([40,41] name[41,44] .[44,45] name[45,49] ([49,50] name[50,55] )[55,56] ,[56,57] name[58,63] )[63,64] ;[64,65] function[66,74] name[75,80] ([80,81] name[81,87] ,[87,88] name[89,94] )[94,95] {[96,97] {[99,100] name[103,106] name[107,110] =[111,112] name[113,119] .[119,120] name[120,125] ;[125,126] name[129,133] ([133,134] name[134,137] )[137,138] ;[138,139] ([142,143] ([143,144] )[144,145] =>[146,148] {[149,150] var[154,157] name[158,163] =[164,165] name[166,171] ;[171,172] name[176,180] ([180,181] ++/--[181,183] name[183,188] )[188,189] ;[189,190] }[193,194] )[194,195] ([195,196] )[196,197] ;[197,198] }[200,201] }[202,203] function[204,212] name[213,219] ([219,220] name[220,226] ,[226,227] name[228,233] )[233,234] {[235,236] {[238,239] name[242,245] name[246,249] =[250,251] name[252,258] .[258,259] name[259,264] ;[264,265] {[268,269] name[273,276] name[277,282] =[283,284] name[285,290] ;[290,291] name[295,299] ([299,300] [[300,301] name[301,304] ,[304,305] name[306,311] ,[311,312] name[313,318] ][318,319] .[319,320] name[320,324] ([324,325] string[325,327|326,326]="" )[327,328] )[328,329] ;[329,330] ([334,335] ([335,336] )[336,337] =>[338,340] {[341,342] var[347,350] name[351,356] =[357,358] name[359,364] ,[364,365] name[371,376] =[377,378] name[379,382] ;[382,383] name[388,392] ([392,393] [[393,394] ++/--[394,396] name[396,401] ,[401,402] ++/--[403,405] name[405,410] ][410,411] .[411,412] name[412,416] ([416,417] string[417,419|418,418]="" )[419,420] )[420,421] ;[421,422] }[426,427] )[427,428] ([428,429] )[429,430] ;[430,431] }[434,435] }[437,438] }[439,440] name[441,446] ([446,447] {[447,448] name[449,454] :[454,455] num[456,457] }[458,459] ,[459,460] num[461,462] )[462,463] ;[463,464] name[465,471] ([471,472] {[472,473] name[474,479] :[479,480] num[481,482] }[483,484] ,[484,485] num[486,487] )[487,488] ;[488,489] name[490,497] .[497,498] name[498,501] ([501,502] name[502,505] .[505,506] name[506,510] ([510,511] )[511,512] )[512,513] ;[513,514] end=515
```

## parses: tree

```
Program[0,515] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="log"
      init: ArrayExpression[12,14]
  body[1]: VariableDeclaration[16,65] kind="const"
    declarations: VariableDeclarator[22,64]
      id: Identifier[22,26] name="call"
      init: ArrowFunctionExpression[29,64] expression
        params: Identifier[30,35] name="value"
        body: SequenceExpression[41,63]
          expressions[0]: CallExpression[41,56]
            callee: MemberExpression[41,49]
              object: Identifier[41,44] name="log"
              property: Identifier[45,49] name="push"
            arguments: Identifier[50,55] name="value"
          expressions[1]: Identifier[58,63] name="value"
  body[2]: FunctionDeclaration[66,203]
    id: Identifier[75,80] name="block"
    params[0]: Identifier[81,87] name="holder"
    params[1]: Identifier[89,94] name="start"
    body: BlockStatement[96,203]
      body: BlockStatement[99,201]
        body[0]: VariableDeclaration[103,126] kind="let"
          declarations: VariableDeclarator[107,125]
            id: Identifier[107,110] name="own"
            init: MemberExpression[113,125]
              object: Identifier[113,119] name="holder"
              property: Identifier[120,125] name="value"
        body[1]: ExpressionStatement[129,139]
          expression: CallExpression[129,138]
            callee: Identifier[129,133] name="call"
            arguments: Identifier[134,137] name="own"
        body[2]: ExpressionStatement[142,198]
          expression: CallExpression[142,197]
            callee: ArrowFunctionExpression[143,194]
              body: BlockStatement[149,194]
                body[0]: VariableDeclaration[154,172] kind="var"
                  declarations: VariableDeclarator[158,171]
                    id: Identifier[158,163] name="count"
                    init: Identifier[166,171] name="start"
                body[1]: ExpressionStatement[176,190]
                  expression: CallExpression[176,189]
                    callee: Identifier[176,180] name="call"
                    arguments: UpdateExpression[181,188] prefix operator="++"
                      argument: Identifier[183,188] name="count"
  body[3]: FunctionDeclaration[204,440]
    id: Identifier[213,219] name="deeper"
    params[0]: Identifier[220,226] name="holder"
    params[1]: Identifier[228,233] name="start"
    body: BlockStatement[235,440]
      body: BlockStatement[238,438]
        body[0]: VariableDeclaration[242,265] kind="let"
          declarations: VariableDeclarator[246,264]
            id: Identifier[246,249] name="own"
            init: MemberExpression[252,264]
              object: Identifier[252,258] name="holder"
              property: Identifier[259,264] name="value"
        body[1]: BlockStatement[268,435]
          body[0]: VariableDeclaration[273,291] kind="let"
            declarations: VariableDeclarator[277,290]
              id: Identifier[277,282] name="inner"
              init: Identifier[285,290] name="start"
          body[1]: ExpressionStatement[295,330]
            expression: CallExpression[295,329]
              callee: Identifier[295,299] name="call"
              arguments: CallExpression[300,328]
                callee: MemberExpression[300,324]
                  object: ArrayExpression[300,319]
                    elements[0]: Identifier[301,304] name="own"
                    elements[1]: Identifier[306,311] name="inner"
                    elements[2]: Identifier[313,318] name="inner"
                  property: Identifier[320,324] name="join"
                arguments: Literal[325,327] raw="\"\""
          body[2]: ExpressionStatement[334,431]
            expression: CallExpression[334,430]
              callee: ArrowFunctionExpression[335,427]
                body: BlockStatement[341,427]
                  body[0]: VariableDeclaration[347,383] kind="var"
                    declarations[0]: VariableDeclarator[351,364]
                      id: Identifier[351,356] name="count"
                      init: Identifier[359,364] name="start"
                    declarations[1]: VariableDeclarator[371,382]
                      id: Identifier[371,376] name="other"
                      init: Identifier[379,382] name="own"
                  body[1]: ExpressionStatement[388,422]
                    expression: CallExpression[388,421]
                      callee: Identifier[388,392] name="call"
                      arguments: CallExpression[393,420]
                        callee: MemberExpression[393,416]
                          object: ArrayExpression[393,411]
                            elements[0]: UpdateExpression[394,401] prefix operator="++"
                              argument: Identifier[396,401] name="count"
                            elements[1]: UpdateExpression[403,410] prefix operator="--"
                              argument: Identifier[405,410] name="other"
                          property: Identifier[412,416] name="join"
                        arguments: Literal[417,419] raw="\"\""
  body[4]: ExpressionStatement[441,464]
    expression: CallExpression[441,463]
      callee: Identifier[441,446] name="block"
      arguments[0]: ObjectExpression[447,459]
        properties: Property[449,457] kind="init"
          key: Identifier[449,454] name="value"
          value: Literal[456,457] value=5 raw="5"
      arguments[1]: Literal[461,462] value=1 raw="1"
  body[5]: ExpressionStatement[465,489]
    expression: CallExpression[465,488]
      callee: Identifier[465,471] name="deeper"
      arguments[0]: ObjectExpression[472,484]
        properties: Property[474,482] kind="init"
          key: Identifier[474,479] name="value"
          value: Literal[481,482] value=6 raw="6"
      arguments[1]: Literal[486,487] value=2 raw="2"
  body[6]: ExpressionStatement[490,514]
    expression: CallExpression[490,513]
      callee: MemberExpression[490,501]
        object: Identifier[490,497] name="console"
        property: Identifier[498,501] name="log"
      arguments: CallExpression[502,512]
        callee: MemberExpression[502,510]
          object: Identifier[502,505] name="log"
          property: Identifier[506,510] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function block(holder, start) {
  {
    let own = holder.value;
    call(own);
    (
      () => {
        var count = start;
        call(++count);
      }
    )();
  }
}
function deeper(holder, start) {
  {
    let own = holder.value;
    {
      let inner = start;
      call([own, inner, inner].join(""));
      (
        () => {
          var count = start, other = own;
          call([++count, --other].join(""));
        }
      )();
    }
  }
}
block({ value: 5 }, 1);
deeper({ value: 6 }, 2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
const log=[];const call=value=>(log.push(value),value);function block(holder,start){{let own=holder.value;call(own);(()=>{var count=start;call(++count)})()}}function deeper(holder,start){{let own=holder.value;{let inner=start;call([own,inner,inner].join(""));(()=>{var count=start,other=own;call([++count,--other].join(""))})()}}}block({value:5},1);deeper({value:6},2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
const log=[],call=l=>(log.push(l),l);function block(l,o){{let n=l.value;call(n);var e=o;call(++e)}}function deeper(l,o){{let t=l.value;call([t,o,o].join(""));var e=o,n=t;call(++e+""+--n)}}block({value:5},1),deeper({value:6},2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
const log = [];
const call = (value) => (log.push(value), value);
function block(holder, start) {
	{
		let own = holder.value;
		call(own);
		(() => {
			var count = start;
			call(++count);
		})();
	}
}
function deeper(holder, start) {
	{
		let own = holder.value;
		{
			let inner = start;
			call([own, inner, inner].join(""));
			(() => {
				var count = start,
					other = own;
				call([++count, --other].join(""));
			})();
		}
	}
}
block({ value: 5 }, 1);
deeper({ value: 6 }, 2);
console.log(log.join());

```
