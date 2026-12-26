## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ,[13,14] name[15,21] =[22,23] num[24,25] ;[25,26] function[28,36] name[37,41] ([41,42] name[42,47] )[47,48] {[49,50] if[52,54] ([55,56] name[56,61] ==/!=/===/!==[62,64] num[65,66] )[66,67] return[68,74] ;[74,75] name[77,82] ++/--[82,84] ;[84,85] if[87,89] ([90,91] name[91,96] ==/!=/===/!==[97,99] num[100,101] )[101,102] name[103,109] =[110,111] name[112,117] ;[117,118] }[119,120] name[122,126] ([126,127] num[127,128] )[128,129] ;[129,130] name[131,135] ([135,136] num[136,137] )[137,138] ;[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,157] ,[157,158] name[159,165] )[165,166] ;[166,167] name[169,172] name[173,184] =[185,186] num[187,188] ;[188,189] name[190,194] ([194,195] {[195,196] name[198,205] ([205,206] )[206,207] {[208,209] name[212,219] .[219,220] name[220,223] ([223,224] string[224,233|225,232]="convert" ,[233,234] ++/--[235,237] name[237,248] )[248,249] ;[249,250] return[253,259] name[260,271] ==/!=/===/!==[272,275] num[276,277] ?[278,279] num[280,281] :[282,283] num[284,285] ;[285,286] }[288,289] }[290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[306,311] ,[311,312] name[313,319] )[319,320] ;[320,321] try[323,326] {[327,328] name[330,334] ([334,335] {[335,336] name[339,346] ([346,347] )[347,348] {[349,350] if[354,356] ([357,358] ++/--[358,360] name[360,371] ==/!=/===/!==[372,375] num[376,377] )[377,378] throw[379,384] name[385,390] ([390,391] string[391,397|392,396]="stop" )[397,398] ;[398,399] return[403,409] num[410,411] ;[411,412] }[415,416] }[418,419] )[419,420] ;[420,421] }[422,423] catch[424,429] ([430,431] name[431,436] )[436,437] {[438,439] name[441,448] .[448,449] name[449,452] ([452,453] name[453,458] .[458,459] name[459,466] ,[466,467] name[468,473] ,[473,474] name[475,481] )[481,482] ;[482,483] }[484,485] name[487,491] ([491,492] name[492,498] ([498,499] string[499,506|500,505]="value" )[506,507] )[507,508] ;[508,509] name[510,517] .[517,518] name[518,521] ([521,522] name[522,527] ,[527,528] name[529,535] )[535,536] ;[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: VariableDeclaration[0,26] kind="var"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
    declarations[1]: VariableDeclarator[15,25]
      id: Identifier[15,21] name="result"
      init: Literal[24,25] value=0 raw="0"
  body[1]: FunctionDeclaration[28,120]
    id: Identifier[37,41] name="copy"
    params: Identifier[42,47] name="value"
    body: BlockStatement[49,120]
      body[0]: IfStatement[52,75]
        test: BinaryExpression[56,66] operator="=="
          left: Identifier[56,61] name="value"
          right: Literal[65,66] value=1 raw="1"
        consequent: ReturnStatement[68,75]
      body[1]: ExpressionStatement[77,85]
        expression: UpdateExpression[77,84] operator="++"
          argument: Identifier[77,82] name="count"
      body[2]: IfStatement[87,118]
        test: BinaryExpression[91,101] operator="=="
          left: Identifier[91,96] name="value"
          right: Literal[100,101] value=2 raw="2"
        consequent: ExpressionStatement[103,118]
          expression: AssignmentExpression[103,117] operator="="
            left: Identifier[103,109] name="result"
            right: Identifier[112,117] name="count"
  body[2]: ExpressionStatement[122,130]
    expression: CallExpression[122,129]
      callee: Identifier[122,126] name="copy"
      arguments: Literal[127,128] value=0 raw="0"
  body[3]: ExpressionStatement[131,139]
    expression: CallExpression[131,138]
      callee: Identifier[131,135] name="copy"
      arguments: Literal[136,137] value=2 raw="2"
  body[4]: ExpressionStatement[140,167]
    expression: CallExpression[140,166]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments[0]: Identifier[152,157] name="count"
      arguments[1]: Identifier[159,165] name="result"
  body[5]: VariableDeclaration[169,189] kind="let"
    declarations: VariableDeclarator[173,188]
      id: Identifier[173,184] name="conversions"
      init: Literal[187,188] value=0 raw="0"
  body[6]: ExpressionStatement[190,293]
    expression: CallExpression[190,292]
      callee: Identifier[190,194] name="copy"
      arguments: ObjectExpression[195,291]
        properties: Property[198,289] method kind="init"
          key: Identifier[198,205] name="valueOf"
          value: FunctionExpression[205,289]
            body: BlockStatement[208,289]
              body[0]: ExpressionStatement[212,250]
                expression: CallExpression[212,249]
                  callee: MemberExpression[212,223]
                    object: Identifier[212,219] name="console"
                    property: Identifier[220,223] name="log"
                  arguments[0]: Literal[224,233] value="convert" raw="\"convert\""
                  arguments[1]: UpdateExpression[235,248] prefix operator="++"
                    argument: Identifier[237,248] name="conversions"
              body[1]: ReturnStatement[253,286]
                argument: ConditionalExpression[260,285]
                  test: BinaryExpression[260,277] operator="==="
                    left: Identifier[260,271] name="conversions"
                    right: Literal[276,277] value=1 raw="1"
                  consequent: Literal[280,281] value=0 raw="0"
                  alternate: Literal[284,285] value=2 raw="2"
  body[7]: ExpressionStatement[294,321]
    expression: CallExpression[294,320]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: Identifier[306,311] name="count"
      arguments[1]: Identifier[313,319] name="result"
  body[8]: TryStatement[323,485]
    block: BlockStatement[327,423]
      body: ExpressionStatement[330,421]
        expression: CallExpression[330,420]
          callee: Identifier[330,334] name="copy"
          arguments: ObjectExpression[335,419]
            properties: Property[339,416] method kind="init"
              key: Identifier[339,346] name="valueOf"
              value: FunctionExpression[346,416]
                body: BlockStatement[349,416]
                  body[0]: IfStatement[354,399]
                    test: BinaryExpression[358,377] operator="==="
                      left: UpdateExpression[358,371] prefix operator="++"
                        argument: Identifier[360,371] name="conversions"
                      right: Literal[376,377] value=4 raw="4"
                    consequent: ThrowStatement[379,399]
                      argument: CallExpression[385,398]
                        callee: Identifier[385,390] name="Error"
                        arguments: Literal[391,397] value="stop" raw="\"stop\""
                  body[1]: ReturnStatement[403,412]
                    argument: Literal[410,411] value=0 raw="0"
    handler: CatchClause[424,485]
      param: Identifier[431,436] name="error"
      body: BlockStatement[438,485]
        body: ExpressionStatement[441,483]
          expression: CallExpression[441,482]
            callee: MemberExpression[441,452]
              object: Identifier[441,448] name="console"
              property: Identifier[449,452] name="log"
            arguments[0]: MemberExpression[453,466]
              object: Identifier[453,458] name="error"
              property: Identifier[459,466] name="message"
            arguments[1]: Identifier[468,473] name="count"
            arguments[2]: Identifier[475,481] name="result"
  body[9]: ExpressionStatement[487,509]
    expression: CallExpression[487,508]
      callee: Identifier[487,491] name="copy"
      arguments: CallExpression[492,507]
        callee: Identifier[492,498] name="Symbol"
        arguments: Literal[499,506] value="value" raw="\"value\""
  body[10]: ExpressionStatement[510,537]
    expression: CallExpression[510,536]
      callee: MemberExpression[510,521]
        object: Identifier[510,517] name="console"
        property: Identifier[518,521] name="log"
      arguments[0]: Identifier[522,527] name="count"
      arguments[1]: Identifier[529,535] name="result"
```

## prints {"mode":"beautify"}: code

```
var count = 0, result = 0;

function copy(value) {
  if (value == 1) return;
  count++;
  if (value == 2) result = count;
}

copy(0);
copy(2);
console.log(count, result);

let conversions = 0;
copy({
  valueOf() {
    console.log("convert", ++conversions);
    return conversions === 1 ? 0 : 2;
  },
});
console.log(count, result);

try {
  copy({
    valueOf() {
      if (++conversions === 4) throw Error("stop");
      return 0;
    },
  });
} catch (error) {
  console.log(error.message, count, result);
}

copy(Symbol("value"));
console.log(count, result);
```

## prints {"mode":"minify"}: code

```
var count=0,result=0;function copy(value){if(value==1)return;count++;if(value==2)result=count}copy(0);copy(2);console.log(count,result);let conversions=0;copy({valueOf(){console.log("convert",++conversions);return conversions===1?0:2}});console.log(count,result);try{copy({valueOf(){if(++conversions===4)throw Error("stop");return 0}})}catch(error){console.log(error.message,count,result)}copy(Symbol("value"));console.log(count,result);
```

## prints {"compress":{"defaults":false,"conditionals":true,"if_return":true,"sequences":true},"mangle":false,"module":false,"sourceType":"script","mode":"minify"}: code

```
var count=0,result=0;function copy(value){value==1||(count++,value==2&&(result=count))}copy(0),copy(2),console.log(count,result);let conversions=0;copy({valueOf:()=>(console.log("convert",++conversions),conversions===1?0:2)}),console.log(count,result);try{copy({valueOf(){if(++conversions===4)throw Error("stop");return 0}})}catch(error){console.log(error.message,count,result)}copy(Symbol("value")),console.log(count,result);
```

## prints {"mode":"copy"}: code

```
var count = 0, result = 0;

function copy(value) {
	if (value == 1) return;
	count++;
	if (value == 2) result = count;
}

copy(0);
copy(2);
console.log(count, result);

let conversions = 0;
copy({
	valueOf() {
		console.log("convert", ++conversions);
		return conversions === 1 ? 0 : 2;
	}
});
console.log(count, result);

try {
	copy({
		valueOf() {
			if (++conversions === 4) throw Error("stop");
			return 0;
		}
	});
} catch (error) {
	console.log(error.message, count, result);
}

copy(Symbol("value"));
console.log(count, result);

```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"if_return":true,"sequences":true},"mangle":false}: code

```
var count=0,result=0;function copy(value){value==1||(count++,value==2&&(result=count))}copy(0),copy(2),console.log(count,result);let conversions=0;copy({valueOf:()=>(console.log("convert",++conversions),conversions===1?0:2)}),console.log(count,result);try{copy({valueOf(){if(++conversions===4)throw Error("stop");return 0}})}catch(error){console.log(error.message,count,result)}copy(Symbol("value")),console.log(count,result);
```
