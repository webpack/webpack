## tokenizes: tokens

```
name[0,10] .[10,11] name[11,18] =[19,20] function[21,29] ([30,31] )[31,32] {[33,34] name[36,43] .[43,44] name[44,47] ([47,48] string[48,57|49,56]="compute" )[57,58] ;[58,59] return[61,67] num[68,69] ;[69,70] }[71,72] ;[72,73] name[74,84] .[84,85] name[85,92] =[93,94] function[95,103] ([104,105] )[105,106] {[107,108] name[110,117] .[117,118] name[118,121] ([121,122] string[122,127|123,126]="key" )[127,128] ;[128,129] return[131,137] string[138,146|139,145]="getter" ;[146,147] }[148,149] ;[149,150] name[151,161] .[161,162] name[162,167] =[168,169] function[170,178] ([179,180] )[180,181] {[182,183] var[185,188] name[189,194] =[195,196] name[197,207] .[207,208] name[208,215] ([215,216] )[216,217] ;[217,218] return[220,226] {[227,228] name[231,234] name[235,241] ([241,242] )[242,243] {[244,245] return[249,255] string[256,263|257,262]="value" ;[263,264] }[267,268] ,[268,269] name[272,277] }[279,280] ;[280,281] }[282,283] ;[283,284] name[285,295] .[295,296] name[296,304] =[305,306] function[307,315] ([316,317] )[317,318] {[319,320] var[322,325] name[326,331] =[332,333] name[334,344] .[344,345] name[345,352] ([352,353] )[353,354] ;[354,355] return[357,363] {[364,365] name[368,371] [[372,373] name[373,383] .[383,384] name[384,391] ([391,392] )[392,393] ][393,394] ([394,395] )[395,396] {[397,398] return[402,408] string[409,416|410,415]="value" ;[416,417] }[420,421] ,[421,422] name[425,430] }[432,433] ;[433,434] }[435,436] ;[436,437] name[439,446] .[446,447] name[447,450] ([450,451] name[451,461] .[461,462] name[462,467] ([467,468] )[468,469] .[469,470] name[470,475] )[475,476] ;[476,477] name[478,485] .[485,486] name[486,489] ([489,490] name[490,500] .[500,501] name[501,509] ([509,510] )[510,511] .[511,512] name[512,517] )[517,518] ;[518,519] end=520
```

## parses: tree

```
Program[0,520] sourceType="module"
  body[0]: ExpressionStatement[0,73]
    expression: AssignmentExpression[0,72] operator="="
      left: MemberExpression[0,18]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,18] name="compute"
      right: FunctionExpression[21,72]
        body: BlockStatement[33,72]
          body[0]: ExpressionStatement[36,59]
            expression: CallExpression[36,58]
              callee: MemberExpression[36,47]
                object: Identifier[36,43] name="console"
                property: Identifier[44,47] name="log"
              arguments: Literal[48,57] value="compute" raw="\"compute\""
          body[1]: ReturnStatement[61,70]
            argument: Literal[68,69] value=3 raw="3"
  body[1]: ExpressionStatement[74,150]
    expression: AssignmentExpression[74,149] operator="="
      left: MemberExpression[74,92]
        object: Identifier[74,84] name="globalThis"
        property: Identifier[85,92] name="readKey"
      right: FunctionExpression[95,149]
        body: BlockStatement[107,149]
          body[0]: ExpressionStatement[110,129]
            expression: CallExpression[110,128]
              callee: MemberExpression[110,121]
                object: Identifier[110,117] name="console"
                property: Identifier[118,121] name="log"
              arguments: Literal[122,127] value="key" raw="\"key\""
          body[1]: ReturnStatement[131,147]
            argument: Literal[138,146] value="getter" raw="\"getter\""
  body[2]: ExpressionStatement[151,284]
    expression: AssignmentExpression[151,283] operator="="
      left: MemberExpression[151,167]
        object: Identifier[151,161] name="globalThis"
        property: Identifier[162,167] name="plain"
      right: FunctionExpression[170,283]
        body: BlockStatement[182,283]
          body[0]: VariableDeclaration[185,218] kind="var"
            declarations: VariableDeclarator[189,217]
              id: Identifier[189,194] name="value"
              init: CallExpression[197,217]
                callee: MemberExpression[197,215]
                  object: Identifier[197,207] name="globalThis"
                  property: Identifier[208,215] name="compute"
          body[1]: ReturnStatement[220,281]
            argument: ObjectExpression[227,280]
              properties[0]: Property[231,268] kind="get"
                key: Identifier[235,241] name="getter"
                value: FunctionExpression[241,268]
                  body: BlockStatement[244,268]
                    body: ReturnStatement[249,264]
                      argument: Literal[256,263] value="value" raw="\"value\""
              properties[1]: Property[272,277] shorthand kind="init"
                key: Identifier[272,277] name="value"
                value: Identifier[272,277] name="value"
  body[3]: ExpressionStatement[285,437]
    expression: AssignmentExpression[285,436] operator="="
      left: MemberExpression[285,304]
        object: Identifier[285,295] name="globalThis"
        property: Identifier[296,304] name="computed"
      right: FunctionExpression[307,436]
        body: BlockStatement[319,436]
          body[0]: VariableDeclaration[322,355] kind="var"
            declarations: VariableDeclarator[326,354]
              id: Identifier[326,331] name="value"
              init: CallExpression[334,354]
                callee: MemberExpression[334,352]
                  object: Identifier[334,344] name="globalThis"
                  property: Identifier[345,352] name="compute"
          body[1]: ReturnStatement[357,434]
            argument: ObjectExpression[364,433]
              properties[0]: Property[368,421] computed kind="get"
                key: CallExpression[373,393]
                  callee: MemberExpression[373,391]
                    object: Identifier[373,383] name="globalThis"
                    property: Identifier[384,391] name="readKey"
                value: FunctionExpression[394,421]
                  body: BlockStatement[397,421]
                    body: ReturnStatement[402,417]
                      argument: Literal[409,416] value="value" raw="\"value\""
              properties[1]: Property[425,430] shorthand kind="init"
                key: Identifier[425,430] name="value"
                value: Identifier[425,430] name="value"
  body[4]: ExpressionStatement[439,477]
    expression: CallExpression[439,476]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments: MemberExpression[451,475]
        object: CallExpression[451,469]
          callee: MemberExpression[451,467]
            object: Identifier[451,461] name="globalThis"
            property: Identifier[462,467] name="plain"
        property: Identifier[470,475] name="value"
  body[5]: ExpressionStatement[478,519]
    expression: CallExpression[478,518]
      callee: MemberExpression[478,489]
        object: Identifier[478,485] name="console"
        property: Identifier[486,489] name="log"
      arguments: MemberExpression[490,517]
        object: CallExpression[490,511]
          callee: MemberExpression[490,509]
            object: Identifier[490,500] name="globalThis"
            property: Identifier[501,509] name="computed"
        property: Identifier[512,517] name="value"
```

## prints {"mode":"beautify"}: code

```
globalThis.compute =
  function() {
    console.log("compute");
    return 3;
  };
globalThis.readKey =
  function() {
    console.log("key");
    return "getter";
  };
globalThis.plain =
  function() {
    var value = globalThis.compute();
    return {
      get getter() {
        return "value";
      },
      value: value
    };
  };
globalThis.computed =
  function() {
    var value = globalThis.compute();
    return {
      get [globalThis.readKey()]() {
        return "value";
      },
      value: value
    };
  };
console.log(globalThis.plain().value);
console.log(globalThis.computed().value);
```

## prints {"mode":"minify"}: code

```
globalThis.compute=function(){console.log("compute");return 3};globalThis.readKey=function(){console.log("key");return"getter"};globalThis.plain=function(){var value=globalThis.compute();return{get getter(){return"value"},value:value}};globalThis.computed=function(){var value=globalThis.compute();return{get[globalThis.readKey()](){return"value"},value:value}};console.log(globalThis.plain().value);console.log(globalThis.computed().value);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.compute=function(){return console.log("compute"),3},globalThis.readKey=function(){console.log("key");return"getter"},globalThis.plain=function(){return{get getter(){return"value"},value:globalThis.compute()}},globalThis.computed=function(){var value=globalThis.compute();return{get[globalThis.readKey()](){return"value"},value:value}},console.log(globalThis.plain().value),console.log(globalThis.computed().value);
```

## prints {"mode":"copy"}: code

```
globalThis.compute = function () {
	console.log("compute");
	return 3;
};
globalThis.readKey = function () {
	console.log("key");
	return "getter";
};
globalThis.plain = function () {
	var value = globalThis.compute();
	return {
		get getter() {
			return "value";
		},
		value
	};
};
globalThis.computed = function () {
	var value = globalThis.compute();
	return {
		get [globalThis.readKey()]() {
			return "value";
		},
		value
	};
};

console.log(globalThis.plain().value);
console.log(globalThis.computed().value);

```
