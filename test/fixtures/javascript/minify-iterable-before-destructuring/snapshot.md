## tokenizes: tokens

```
export[0,6] function[7,15] name[16,19] ([19,20] )[20,21] {[22,23] name[25,28] name[29,32] =[33,34] num[35,36] ;[36,37] name[39,42] name[43,48] =[49,50] name[51,59] .[59,60] name[60,65] ;[65,66] for[68,71] ([72,73] name[73,76] [[77,78] name[78,82] ,[82,83] name[84,89] ][89,90] name[91,93] name[94,99] )[99,100] name[101,104] _=[105,107] name[108,112] +/-[113,114] name[115,120] ;[120,121] return[123,129] name[130,133] ;[133,134] }[135,136] export[137,143] function[144,152] name[153,161] ([161,162] )[162,163] {[164,165] name[167,170] name[171,174] =[175,176] num[177,178] ;[178,179] name[181,184] name[185,190] =[191,192] name[193,201] .[201,202] name[202,207] ;[207,208] for[210,213] ([214,215] name[215,218] [[219,220] name[220,228] =[229,230] num[231,232] ,[232,233] name[234,239] ][239,240] name[241,243] name[244,249] )[249,250] name[251,254] _=[255,257] name[258,266] +/-[267,268] name[269,274] ;[274,275] return[277,283] name[284,287] ;[287,288] }[289,290] name[291,301] .[301,302] name[302,310] =[311,312] {[313,314] name[316,319] name[320,325] ([325,326] )[326,327] {[328,329] name[332,339] .[339,340] name[340,343] ([343,344] string[344,350|345,349]="read" )[350,351] ;[351,352] return[355,361] [[362,363] [[363,364] num[364,365] ,[365,366] num[367,368] ][368,369] ,[369,370] [[371,372] num[372,373] ,[373,374] num[375,376] ][376,377] ][377,378] ;[378,379] }[381,382] }[383,384] ;[384,385] name[386,393] .[393,394] name[394,397] ([397,398] name[398,401] ([401,402] )[402,403] ,[403,404] name[405,413] ([413,414] )[414,415] )[415,416] ;[416,417] name[418,425] .[425,426] name[426,429] ([429,430] name[430,433] ([433,434] )[434,435] ,[435,436] name[437,445] ([445,446] )[446,447] )[447,448] ;[448,449] end=450
```

## parses: tree

```
Program[0,450] sourceType="module"
  body[0]: ExportNamedDeclaration[0,136]
    declaration: FunctionDeclaration[7,136]
      id: Identifier[16,19] name="sum"
      body: BlockStatement[22,136]
        body[0]: VariableDeclaration[25,37] kind="let"
          declarations: VariableDeclarator[29,36]
            id: Identifier[29,32] name="sum"
            init: Literal[35,36] value=0 raw="0"
        body[1]: VariableDeclaration[39,66] kind="let"
          declarations: VariableDeclarator[43,65]
            id: Identifier[43,48] name="pairs"
            init: MemberExpression[51,65]
              object: Identifier[51,59] name="fixtures"
              property: Identifier[60,65] name="pairs"
        body[2]: ForOfStatement[68,121]
          left: VariableDeclaration[73,90] kind="let"
            declarations: VariableDeclarator[77,90]
              id: ArrayPattern[77,90]
                elements[0]: Identifier[78,82] name="left"
                elements[1]: Identifier[84,89] name="right"
          right: Identifier[94,99] name="pairs"
          body: ExpressionStatement[101,121]
            expression: AssignmentExpression[101,120] operator="+="
              left: Identifier[101,104] name="sum"
              right: BinaryExpression[108,120] operator="+"
                left: Identifier[108,112] name="left"
                right: Identifier[115,120] name="right"
        body[3]: ReturnStatement[123,134]
          argument: Identifier[130,133] name="sum"
  body[1]: ExportNamedDeclaration[137,290]
    declaration: FunctionDeclaration[144,290]
      id: Identifier[153,161] name="shadowed"
      body: BlockStatement[164,290]
        body[0]: VariableDeclaration[167,179] kind="let"
          declarations: VariableDeclarator[171,178]
            id: Identifier[171,174] name="sum"
            init: Literal[177,178] value=0 raw="0"
        body[1]: VariableDeclaration[181,208] kind="let"
          declarations: VariableDeclarator[185,207]
            id: Identifier[185,190] name="pairs"
            init: MemberExpression[193,207]
              object: Identifier[193,201] name="fixtures"
              property: Identifier[202,207] name="pairs"
        body[2]: ForOfStatement[210,275]
          left: VariableDeclaration[215,240] kind="let"
            declarations: VariableDeclarator[219,240]
              id: ArrayPattern[219,240]
                elements[0]: AssignmentPattern[220,232]
                  left: Identifier[220,228] name="fixtures"
                  right: Literal[231,232] value=0 raw="0"
                elements[1]: Identifier[234,239] name="right"
          right: Identifier[244,249] name="pairs"
          body: ExpressionStatement[251,275]
            expression: AssignmentExpression[251,274] operator="+="
              left: Identifier[251,254] name="sum"
              right: BinaryExpression[258,274] operator="+"
                left: Identifier[258,266] name="fixtures"
                right: Identifier[269,274] name="right"
        body[3]: ReturnStatement[277,288]
          argument: Identifier[284,287] name="sum"
  body[2]: ExpressionStatement[291,385]
    expression: AssignmentExpression[291,384] operator="="
      left: MemberExpression[291,310]
        object: Identifier[291,301] name="globalThis"
        property: Identifier[302,310] name="fixtures"
      right: ObjectExpression[313,384]
        properties: Property[316,382] kind="get"
          key: Identifier[320,325] name="pairs"
          value: FunctionExpression[325,382]
            body: BlockStatement[328,382]
              body[0]: ExpressionStatement[332,352]
                expression: CallExpression[332,351]
                  callee: MemberExpression[332,343]
                    object: Identifier[332,339] name="console"
                    property: Identifier[340,343] name="log"
                  arguments: Literal[344,350] value="read" raw="\"read\""
              body[1]: ReturnStatement[355,379]
                argument: ArrayExpression[362,378]
                  elements[0]: ArrayExpression[363,369]
                    elements[0]: Literal[364,365] value=1 raw="1"
                    elements[1]: Literal[367,368] value=2 raw="2"
                  elements[1]: ArrayExpression[371,377]
                    elements[0]: Literal[372,373] value=3 raw="3"
                    elements[1]: Literal[375,376] value=4 raw="4"
  body[3]: ExpressionStatement[386,417]
    expression: CallExpression[386,416]
      callee: MemberExpression[386,397]
        object: Identifier[386,393] name="console"
        property: Identifier[394,397] name="log"
      arguments[0]: CallExpression[398,403]
        callee: Identifier[398,401] name="sum"
      arguments[1]: CallExpression[405,415]
        callee: Identifier[405,413] name="shadowed"
  body[4]: ExpressionStatement[418,449]
    expression: CallExpression[418,448]
      callee: MemberExpression[418,429]
        object: Identifier[418,425] name="console"
        property: Identifier[426,429] name="log"
      arguments[0]: CallExpression[430,435]
        callee: Identifier[430,433] name="sum"
      arguments[1]: CallExpression[437,447]
        callee: Identifier[437,445] name="shadowed"
```

## prints {"mode":"beautify"}: code

```
export function sum() {
  let sum = 0;
  let pairs = fixtures.pairs;
  for (let [left, right] of pairs) sum += left + right;
  return sum;
}
export function shadowed() {
  let sum = 0;
  let pairs = fixtures.pairs;
  for (let [fixtures = 0, right] of pairs) sum += fixtures + right;
  return sum;
}
globalThis.fixtures =
  {
    get pairs() {
      console.log("read");
      return [[1, 2], [3, 4]];
    }
  };
console.log(sum(), shadowed());
console.log(sum(), shadowed());
```

## prints {"mode":"minify"}: code

```
export function sum(){let sum=0;let pairs=fixtures.pairs;for(let[left,right]of pairs)sum+=left+right;return sum}export function shadowed(){let sum=0;let pairs=fixtures.pairs;for(let[fixtures=0,right]of pairs)sum+=fixtures+right;return sum}globalThis.fixtures={get pairs(){console.log("read");return[[1,2],[3,4]]}};console.log(sum(),shadowed());console.log(sum(),shadowed());
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function sum(){let sum=0;for(let[left,right]of fixtures.pairs)sum+=left+right;return sum}function shadowed(){let sum=0,pairs=fixtures.pairs;for(let[fixtures,right]of pairs)sum+=fixtures+right;return sum}globalThis.fixtures={get pairs(){console.log("read");return[[1,2],[3,4]]}},console.log(sum(),shadowed()),console.log(sum(),shadowed());
```

## prints {"mode":"copy"}: code

```
export function sum() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [left, right] of pairs) sum += left + right;
	return sum;
}
export function shadowed() {
	let sum = 0;
	let pairs = fixtures.pairs;
	for (let [fixtures = 0, right] of pairs) sum += fixtures + right;
	return sum;
}
globalThis.fixtures = {
	get pairs() {
		console.log("read");
		return [[1, 2], [3, 4]];
	}
};
console.log(sum(), shadowed());
console.log(sum(), shadowed());

```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":true}: code

```
export function sum(){let sum=0;for(let[left,right]of fixtures.pairs)sum+=left+right;return sum}export function shadowed(){let sum=0,pairs=fixtures.pairs;for(let[fixtures=0,right]of pairs)sum+=fixtures+right;return sum}globalThis.fixtures={get pairs(){console.log("read");return[[1,2],[3,4]]}},console.log(sum(),shadowed()),console.log(sum(),shadowed());
```
