## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,42|37,41]="emit" ,[42,43] name[44,49] )[49,50] ;[50,51] return[53,59] name[60,65] ;[65,66] }[67,68] function[69,77] name[78,84] ([84,85] )[85,86] {[87,88] name[90,93] name[94,99] =[100,101] num[102,103] ;[103,104] {[106,107] name[110,113] name[114,120] =[121,122] ([123,124] name[124,128] ([128,129] name[129,134] )[134,135] ,[135,136] num[137,139] )[139,140] ;[140,141] return[144,150] name[151,157] +/-[158,159] name[160,165] ;[165,166] }[168,169] }[170,171] function[172,180] name[181,188] ([188,189] )[189,190] {[191,192] const[194,199] name[200,205] =[206,207] ([208,209] name[209,213] ([213,214] num[214,215] )[215,216] ,[216,217] num[218,220] )[220,221] ;[221,222] return[224,230] +/-[231,232] name[232,237] ;[237,238] }[239,240] function[241,249] name[250,258] ([258,259] )[259,260] {[261,262] name[264,267] name[268,273] =[274,275] ([276,277] name[277,281] ([281,282] num[282,283] )[283,284] ,[284,285] string[286,289|287,288]="a" )[289,290] ;[290,291] return[293,299] typeof[300,306] name[307,312] ;[312,313] }[314,315] function[316,324] name[325,331] ([331,332] )[332,333] {[334,335] name[337,340] name[341,346] =[347,348] ([349,350] name[350,354] ([354,355] num[355,356] )[356,357] ,[357,358] num[359,360] )[360,361] ;[361,362] if[364,366] ([367,368] name[368,373] )[373,374] return[375,381] num[382,383] ;[383,384] return[386,392] num[393,394] ;[394,395] }[396,397] function[398,406] name[407,415] ([415,416] )[416,417] {[418,419] try[421,424] {[425,426] name[429,432] name[433,438] =[439,440] ([441,442] name[442,446] ([446,447] num[447,448] )[448,449] ,[449,450] name[451,455] ([455,456] num[456,457] )[457,458] ,[458,459] num[460,461] )[461,462] ;[462,463] return[466,472] name[473,478] <</>>/>>>[479,481] num[482,483] ;[483,484] }[486,487] finally[488,495] {[496,497] name[500,504] ([504,505] num[505,506] )[506,507] ;[507,508] }[510,511] }[512,513] name[514,521] .[521,522] name[522,525] ([525,526] name[526,532] ([532,533] )[533,534] ,[534,535] name[536,543] ([543,544] )[544,545] ,[545,546] name[547,555] ([555,556] )[556,557] ,[557,558] name[559,565] ([565,566] )[566,567] ,[567,568] name[569,577] ([577,578] )[578,579] )[579,580] ;[580,581] end=582
```

## parses: tree

```
Program[0,582] sourceType="module"
  body[0]: FunctionDeclaration[0,68]
    id: Identifier[9,13] name="emit"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,68]
      body[0]: ExpressionStatement[24,51]
        expression: CallExpression[24,50]
          callee: MemberExpression[24,35]
            object: Identifier[24,31] name="console"
            property: Identifier[32,35] name="log"
          arguments[0]: Literal[36,42] value="emit" raw="\"emit\""
          arguments[1]: Identifier[44,49] name="value"
      body[1]: ReturnStatement[53,66]
        argument: Identifier[60,65] name="value"
  body[1]: FunctionDeclaration[69,171]
    id: Identifier[78,84] name="nested"
    body: BlockStatement[87,171]
      body[0]: VariableDeclaration[90,104] kind="let"
        declarations: VariableDeclarator[94,103]
          id: Identifier[94,99] name="value"
          init: Literal[102,103] value=1 raw="1"
      body[1]: BlockStatement[106,169]
        body[0]: VariableDeclaration[110,141] kind="let"
          declarations: VariableDeclarator[114,140]
            id: Identifier[114,120] name="value2"
            init: SequenceExpression[124,139]
              expressions[0]: CallExpression[124,135]
                callee: Identifier[124,128] name="emit"
                arguments: Identifier[129,134] name="value"
              expressions[1]: Literal[137,139] value=42 raw="42"
        body[1]: ReturnStatement[144,166]
          argument: BinaryExpression[151,165] operator="+"
            left: Identifier[151,157] name="value2"
            right: Identifier[160,165] name="value"
  body[2]: FunctionDeclaration[172,240]
    id: Identifier[181,188] name="negated"
    body: BlockStatement[191,240]
      body[0]: VariableDeclaration[194,222] kind="const"
        declarations: VariableDeclarator[200,221]
          id: Identifier[200,205] name="value"
          init: SequenceExpression[209,220]
            expressions[0]: CallExpression[209,216]
              callee: Identifier[209,213] name="emit"
              arguments: Literal[214,215] value=2 raw="2"
            expressions[1]: Literal[218,220] value=42 raw="42"
      body[1]: ReturnStatement[224,238]
        argument: UnaryExpression[231,237] prefix operator="-"
          argument: Identifier[232,237] name="value"
  body[3]: FunctionDeclaration[241,315]
    id: Identifier[250,258] name="compared"
    body: BlockStatement[261,315]
      body[0]: VariableDeclaration[264,291] kind="let"
        declarations: VariableDeclarator[268,290]
          id: Identifier[268,273] name="value"
          init: SequenceExpression[277,289]
            expressions[0]: CallExpression[277,284]
              callee: Identifier[277,281] name="emit"
              arguments: Literal[282,283] value=3 raw="3"
            expressions[1]: Literal[286,289] value="a" raw="\"a\""
      body[1]: ReturnStatement[293,313]
        argument: UnaryExpression[300,312] prefix operator="typeof"
          argument: Identifier[307,312] name="value"
  body[4]: FunctionDeclaration[316,397]
    id: Identifier[325,331] name="tested"
    body: BlockStatement[334,397]
      body[0]: VariableDeclaration[337,362] kind="let"
        declarations: VariableDeclarator[341,361]
          id: Identifier[341,346] name="value"
          init: SequenceExpression[350,360]
            expressions[0]: CallExpression[350,357]
              callee: Identifier[350,354] name="emit"
              arguments: Literal[355,356] value=4 raw="4"
            expressions[1]: Literal[359,360] value=0 raw="0"
      body[1]: IfStatement[364,384]
        test: Identifier[368,373] name="value"
        consequent: ReturnStatement[375,384]
          argument: Literal[382,383] value=1 raw="1"
      body[2]: ReturnStatement[386,395]
        argument: Literal[393,394] value=2 raw="2"
  body[5]: FunctionDeclaration[398,513]
    id: Identifier[407,415] name="finished"
    body: BlockStatement[418,513]
      body: TryStatement[421,511]
        block: BlockStatement[425,487]
          body[0]: VariableDeclaration[429,463] kind="let"
            declarations: VariableDeclarator[433,462]
              id: Identifier[433,438] name="value"
              init: SequenceExpression[442,461]
                expressions[0]: CallExpression[442,449]
                  callee: Identifier[442,446] name="emit"
                  arguments: Literal[447,448] value=5 raw="5"
                expressions[1]: CallExpression[451,458]
                  callee: Identifier[451,455] name="emit"
                  arguments: Literal[456,457] value=6 raw="6"
                expressions[2]: Literal[460,461] value=3 raw="3"
          body[1]: ReturnStatement[466,484]
            argument: BinaryExpression[473,483] operator="<<"
              left: Identifier[473,478] name="value"
              right: Literal[482,483] value=1 raw="1"
        finalizer: BlockStatement[496,511]
          body: ExpressionStatement[500,508]
            expression: CallExpression[500,507]
              callee: Identifier[500,504] name="emit"
              arguments: Literal[505,506] value=7 raw="7"
  body[6]: ExpressionStatement[514,581]
    expression: CallExpression[514,580]
      callee: MemberExpression[514,525]
        object: Identifier[514,521] name="console"
        property: Identifier[522,525] name="log"
      arguments[0]: CallExpression[526,534]
        callee: Identifier[526,532] name="nested"
      arguments[1]: CallExpression[536,545]
        callee: Identifier[536,543] name="negated"
      arguments[2]: CallExpression[547,557]
        callee: Identifier[547,555] name="compared"
      arguments[3]: CallExpression[559,567]
        callee: Identifier[559,565] name="tested"
      arguments[4]: CallExpression[569,579]
        callee: Identifier[569,577] name="finished"
```

## prints {"mode":"beautify"}: code

```
function emit(value) {
  console.log("emit", value);
  return value;
}
function nested() {
  let value = 1;
  {
    let value2 = (emit(value), 42);
    return value2 + value;
  }
}
function negated() {
  const value = (emit(2), 42);
  return -value;
}
function compared() {
  let value = (emit(3), "a");
  return typeof value;
}
function tested() {
  let value = (emit(4), 0);
  if (value) return 1;
  return 2;
}
function finished() {
  try {
    let value = (emit(5), emit(6), 3);
    return value << 1;
  } finally {
    emit(7);
  }
}
console.log(nested(), negated(), compared(), tested(), finished());
```

## prints {"mode":"minify"}: code

```
function emit(value){console.log("emit",value);return value}function nested(){let value=1;{let value2=(emit(value),42);return value2+value}}function negated(){const value=(emit(2),42);return-value}function compared(){let value=(emit(3),"a");return typeof value}function tested(){let value=(emit(4),0);if(value)return 1;return 2}function finished(){try{let value=(emit(5),emit(6),3);return value<<1}finally{emit(7)}}console.log(nested(),negated(),compared(),tested(),finished());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){return console.log("emit",e),e}console.log(function(){return(e(1),42)+1}(),-(e(2),42),typeof(e(3),"a"),function(){return(e(4),0)?1:2}(),function(){try{return(e(5),e(6),3)<<1}finally{e(7)}}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function emit(value){return console.log("emit",value),value}function nested(){return(emit(1),42)+1}function negated(){return-(emit(2),42)}function compared(){return typeof(emit(3),"a")}function tested(){return(emit(4),0)?1:2}function finished(){try{return(emit(5),emit(6),3)<<1}finally{emit(7)}}console.log(nested(),negated(),compared(),tested(),finished());
```

## prints {"mode":"copy"}: code

```
function emit(value) {
	console.log("emit", value);
	return value;
}
function nested() {
	let value = 1;
	{
		let value2 = (emit(value), 42);
		return value2 + value;
	}
}
function negated() {
	const value = (emit(2), 42);
	return -value;
}
function compared() {
	let value = (emit(3), "a");
	return typeof value;
}
function tested() {
	let value = (emit(4), 0);
	if (value) return 1;
	return 2;
}
function finished() {
	try {
		let value = (emit(5), emit(6), 3);
		return value << 1;
	} finally {
		emit(7);
	}
}
console.log(nested(), negated(), compared(), tested(), finished());

```
