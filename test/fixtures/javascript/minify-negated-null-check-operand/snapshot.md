## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] ,[22,23] name[24,29] )[29,30] {[31,32] return[34,40] !/~[41,42] ([42,43] ([43,44] name[44,49] ==/!=/===/!==[50,53] null[54,58] ||[59,61] name[62,67] ==/!=/===/!==[68,71] void[72,76] num[77,78] )[78,79] &&[80,82] name[83,88] )[88,89] ;[89,90] }[91,92] function[93,101] name[102,109] ([109,110] name[110,115] ,[115,116] name[117,122] )[122,123] {[124,125] return[127,133] !/~[134,135] ([135,136] name[136,141] ||[142,144] ([145,146] name[146,151] ==/!=/===/!==[152,155] null[156,160] &&[161,163] name[164,169] ==/!=/===/!==[170,173] name[174,183] )[183,184] )[184,185] ;[185,186] }[187,188] var[189,192] name[193,199] =[200,201] [[202,203] null[203,207] ,[207,208] name[209,218] ,[218,219] num[220,221] ,[221,222] string[223,225|224,224]="" ,[225,226] {[227,228] }[228,229] ][229,230] ;[230,231] for[232,235] ([236,237] var[237,240] name[241,242] =[243,244] num[245,246] ;[246,247] name[248,249] </>/<=/>=[250,251] name[252,258] .[258,259] name[259,265] ;[265,266] name[267,268] ++/--[268,270] )[270,271] {[272,273] name[275,282] .[282,283] name[283,286] ([286,287] name[287,294] ([294,295] name[295,301] [[301,302] name[302,303] ][303,304] ,[304,305] name[306,307] %[308,309] num[310,311] )[311,312] ,[312,313] name[314,321] ([321,322] name[322,328] [[328,329] name[329,330] ][330,331] ,[331,332] name[333,334] %[335,336] num[337,338] )[338,339] )[339,340] ;[340,341] }[342,343] function[344,352] name[353,360] ([360,361] name[361,366] ,[366,367] name[368,373] )[373,374] {[375,376] return[378,384] !/~[385,386] ([386,387] name[387,392] &&[393,395] name[396,401] ==/!=/===/!==[402,405] null[406,410] &&[411,413] name[414,419] ==/!=/===/!==[420,423] name[424,433] )[433,434] ;[434,435] }[436,437] for[438,441] ([442,443] var[443,446] name[447,448] =[449,450] num[451,452] ;[452,453] name[454,455] </>/<=/>=[456,457] name[458,464] .[464,465] name[465,471] ;[471,472] name[473,474] ++/--[474,476] )[476,477] {[478,479] name[481,488] .[488,489] name[489,492] ([492,493] name[493,500] ([500,501] name[501,507] [[507,508] name[508,509] ][509,510] ,[510,511] name[512,513] %[514,515] num[516,517] )[517,518] )[518,519] ;[519,520] }[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: FunctionDeclaration[0,92]
    id: Identifier[9,16] name="missing"
    params[0]: Identifier[17,22] name="value"
    params[1]: Identifier[24,29] name="other"
    body: BlockStatement[31,92]
      body: ReturnStatement[34,90]
        argument: UnaryExpression[41,89] prefix operator="!"
          argument: LogicalExpression[43,88] operator="&&"
            left: LogicalExpression[44,78] operator="||"
              left: BinaryExpression[44,58] operator="==="
                left: Identifier[44,49] name="value"
                right: Literal[54,58] raw="null"
              right: BinaryExpression[62,78] operator="==="
                left: Identifier[62,67] name="value"
                right: UnaryExpression[72,78] prefix operator="void"
                  argument: Literal[77,78] value=0 raw="0"
            right: Identifier[83,88] name="other"
  body[1]: FunctionDeclaration[93,188]
    id: Identifier[102,109] name="present"
    params[0]: Identifier[110,115] name="value"
    params[1]: Identifier[117,122] name="other"
    body: BlockStatement[124,188]
      body: ReturnStatement[127,186]
        argument: UnaryExpression[134,185] prefix operator="!"
          argument: LogicalExpression[136,184] operator="||"
            left: Identifier[136,141] name="other"
            right: LogicalExpression[146,183] operator="&&"
              left: BinaryExpression[146,160] operator="!=="
                left: Identifier[146,151] name="value"
                right: Literal[156,160] raw="null"
              right: BinaryExpression[164,183] operator="!=="
                left: Identifier[164,169] name="value"
                right: Identifier[174,183] name="undefined"
  body[2]: VariableDeclaration[189,231] kind="var"
    declarations: VariableDeclarator[193,230]
      id: Identifier[193,199] name="inputs"
      init: ArrayExpression[202,230]
        elements[0]: Literal[203,207] raw="null"
        elements[1]: Identifier[209,218] name="undefined"
        elements[2]: Literal[220,221] value=0 raw="0"
        elements[3]: Literal[223,225] raw="\"\""
        elements[4]: ObjectExpression[227,229]
  body[3]: ForStatement[232,343]
    init: VariableDeclaration[237,246] kind="var"
      declarations: VariableDeclarator[241,246]
        id: Identifier[241,242] name="i"
        init: Literal[245,246] value=0 raw="0"
    test: BinaryExpression[248,265] operator="<"
      left: Identifier[248,249] name="i"
      right: MemberExpression[252,265]
        object: Identifier[252,258] name="inputs"
        property: Identifier[259,265] name="length"
    update: UpdateExpression[267,270] operator="++"
      argument: Identifier[267,268] name="i"
    body: BlockStatement[272,343]
      body: ExpressionStatement[275,341]
        expression: CallExpression[275,340]
          callee: MemberExpression[275,286]
            object: Identifier[275,282] name="console"
            property: Identifier[283,286] name="log"
          arguments[0]: CallExpression[287,312]
            callee: Identifier[287,294] name="missing"
            arguments[0]: MemberExpression[295,304] computed
              object: Identifier[295,301] name="inputs"
              property: Identifier[302,303] name="i"
            arguments[1]: BinaryExpression[306,311] operator="%"
              left: Identifier[306,307] name="i"
              right: Literal[310,311] value=2 raw="2"
          arguments[1]: CallExpression[314,339]
            callee: Identifier[314,321] name="present"
            arguments[0]: MemberExpression[322,331] computed
              object: Identifier[322,328] name="inputs"
              property: Identifier[329,330] name="i"
            arguments[1]: BinaryExpression[333,338] operator="%"
              left: Identifier[333,334] name="i"
              right: Literal[337,338] value=2 raw="2"
  body[4]: FunctionDeclaration[344,437]
    id: Identifier[353,360] name="notBoth"
    params[0]: Identifier[361,366] name="value"
    params[1]: Identifier[368,373] name="other"
    body: BlockStatement[375,437]
      body: ReturnStatement[378,435]
        argument: UnaryExpression[385,434] prefix operator="!"
          argument: LogicalExpression[387,433] operator="&&"
            left: LogicalExpression[387,410] operator="&&"
              left: Identifier[387,392] name="other"
              right: BinaryExpression[396,410] operator="!=="
                left: Identifier[396,401] name="value"
                right: Literal[406,410] raw="null"
            right: BinaryExpression[414,433] operator="!=="
              left: Identifier[414,419] name="value"
              right: Identifier[424,433] name="undefined"
  body[5]: ForStatement[438,522]
    init: VariableDeclaration[443,452] kind="var"
      declarations: VariableDeclarator[447,452]
        id: Identifier[447,448] name="j"
        init: Literal[451,452] value=0 raw="0"
    test: BinaryExpression[454,471] operator="<"
      left: Identifier[454,455] name="j"
      right: MemberExpression[458,471]
        object: Identifier[458,464] name="inputs"
        property: Identifier[465,471] name="length"
    update: UpdateExpression[473,476] operator="++"
      argument: Identifier[473,474] name="j"
    body: BlockStatement[478,522]
      body: ExpressionStatement[481,520]
        expression: CallExpression[481,519]
          callee: MemberExpression[481,492]
            object: Identifier[481,488] name="console"
            property: Identifier[489,492] name="log"
          arguments: CallExpression[493,518]
            callee: Identifier[493,500] name="notBoth"
            arguments[0]: MemberExpression[501,510] computed
              object: Identifier[501,507] name="inputs"
              property: Identifier[508,509] name="j"
            arguments[1]: BinaryExpression[512,517] operator="%"
              left: Identifier[512,513] name="j"
              right: Literal[516,517] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function missing(value, other) {
  return !((value === null || value === void 0) && other);
}
function present(value, other) {
  return !(other || value !== null && value !== undefined);
}
var inputs = [null, undefined, 0, "", {}];
for (var i = 0; i < inputs.length; i++) {
  console.log(missing(inputs[i], i % 2), present(inputs[i], i % 2));
}
function notBoth(value, other) {
  return !(other && value !== null && value !== undefined);
}
for (var j = 0; j < inputs.length; j++) {
  console.log(notBoth(inputs[j], j % 2));
}
```

## prints {"mode":"minify"}: code

```
function missing(value,other){return!((value===null||value===void 0)&&other)}function present(value,other){return!(other||value!==null&&value!==undefined)}var inputs=[null,undefined,0,"",{}];for(var i=0;i<inputs.length;i++){console.log(missing(inputs[i],i%2),present(inputs[i],i%2))}function notBoth(value,other){return!(other&&value!==null&&value!==undefined)}for(var j=0;j<inputs.length;j++){console.log(notBoth(inputs[j],j%2))}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(value,other){return value!=null||!other}function present(value,other){return!other&&value==null}for(var inputs=[null,void 0,0,"",{}],i=0;i<inputs.length;i++)console.log(missing(inputs[i],i%2),present(inputs[i],i%2));function notBoth(value,other){return!(other&&value!=null)}for(var j=0;j<inputs.length;j++)console.log(notBoth(inputs[j],j%2));
```

## prints {"mode":"copy"}: code

```
function missing(value, other) {
	return !((value === null || value === void 0) && other);
}
function present(value, other) {
	return !(other || (value !== null && value !== undefined));
}
var inputs = [null, undefined, 0, "", {}];
for (var i = 0; i < inputs.length; i++) {
	console.log(missing(inputs[i], i % 2), present(inputs[i], i % 2));
}
function notBoth(value, other) {
	return !(other && value !== null && value !== undefined);
}
for (var j = 0; j < inputs.length; j++) {
	console.log(notBoth(inputs[j], j % 2));
}

```
