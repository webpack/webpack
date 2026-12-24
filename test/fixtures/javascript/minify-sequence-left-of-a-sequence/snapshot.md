## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] name[34,37] .[37,38] name[38,42] ([42,43] name[43,52] .[52,53] name[53,59] )[59,60] ;[60,61] return[63,69] [[70,71] ][71,72] .[72,73] name[73,77] .[77,78] name[78,82] ([82,83] name[83,92] )[92,93] ;[93,94] }[95,96] function[97,105] name[106,112] ([112,113] name[113,118] )[118,119] {[120,121] return[123,129] name[130,135] ([135,136] ([136,137] ([137,138] name[138,143] =[144,145] num[146,147] )[147,148] ,[148,149] ([150,151] name[151,156] ,[156,157] num[158,159] )[159,160] )[160,161] ,[161,162] name[163,168] )[168,169] ;[169,170] }[171,172] function[173,181] name[182,188] ([188,189] name[189,194] )[194,195] {[196,197] return[199,205] [[206,207] ([207,208] ([208,209] name[209,214] =[215,216] name[217,222] ([222,223] )[223,224] )[224,225] ,[225,226] ([227,228] name[228,233] ,[233,234] num[235,236] )[236,237] )[237,238] ,[238,239] name[240,245] ][245,246] .[246,247] name[247,253] ;[253,254] }[255,256] function[257,265] name[266,271] ([271,272] name[272,277] )[277,278] {[279,280] return[282,288] {[289,290] name[291,296] :[296,297] ([298,299] ([299,300] name[300,305] =[306,307] num[308,309] )[309,310] ,[310,311] ([312,313] name[313,318] ,[318,319] num[320,321] )[321,322] )[322,323] ,[323,324] name[325,331] :[331,332] name[333,338] }[339,340] .[340,341] name[341,346] ;[346,347] }[348,349] name[350,357] .[357,358] name[358,361] ([361,362] name[362,368] ([368,369] num[369,370] )[370,371] ,[371,372] name[373,379] ([379,380] num[380,381] )[381,382] ,[382,383] name[384,389] ([389,390] num[390,391] )[391,392] ,[392,393] name[394,397] .[397,398] name[398,402] ([402,403] )[403,404] )[404,405] ;[405,406] end=407
```

## parses: tree

```
Program[0,407] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,96]
    id: Identifier[23,28] name="count"
    body: BlockStatement[31,96]
      body[0]: ExpressionStatement[34,61]
        expression: CallExpression[34,60]
          callee: MemberExpression[34,42]
            object: Identifier[34,37] name="log"
            property: Identifier[38,42] name="push"
          arguments: MemberExpression[43,59]
            object: Identifier[43,52] name="arguments"
            property: Identifier[53,59] name="length"
      body[1]: ReturnStatement[63,94]
        argument: CallExpression[70,93]
          callee: MemberExpression[70,82]
            object: MemberExpression[70,77]
              object: ArrayExpression[70,72]
              property: Identifier[73,77] name="join"
            property: Identifier[78,82] name="call"
          arguments: Identifier[83,92] name="arguments"
  body[2]: FunctionDeclaration[97,172]
    id: Identifier[106,112] name="passed"
    params: Identifier[113,118] name="value"
    body: BlockStatement[120,172]
      body: ReturnStatement[123,170]
        argument: CallExpression[130,169]
          callee: Identifier[130,135] name="count"
          arguments[0]: SequenceExpression[137,160]
            expressions[0]: AssignmentExpression[138,147] operator="="
              left: Identifier[138,143] name="value"
              right: Literal[146,147] value=1 raw="1"
            expressions[1]: SequenceExpression[151,159]
              expressions[0]: Identifier[151,156] name="value"
              expressions[1]: Literal[158,159] value=2 raw="2"
          arguments[1]: Identifier[163,168] name="value"
  body[3]: FunctionDeclaration[173,256]
    id: Identifier[182,188] name="listed"
    params: Identifier[189,194] name="value"
    body: BlockStatement[196,256]
      body: ReturnStatement[199,254]
        argument: MemberExpression[206,253]
          object: ArrayExpression[206,246]
            elements[0]: SequenceExpression[208,237]
              expressions[0]: AssignmentExpression[209,224] operator="="
                left: Identifier[209,214] name="value"
                right: CallExpression[217,224]
                  callee: Identifier[217,222] name="count"
              expressions[1]: SequenceExpression[228,236]
                expressions[0]: Identifier[228,233] name="value"
                expressions[1]: Literal[235,236] value=3 raw="3"
            elements[1]: Identifier[240,245] name="value"
          property: Identifier[247,253] name="length"
  body[4]: FunctionDeclaration[257,349]
    id: Identifier[266,271] name="keyed"
    params: Identifier[272,277] name="value"
    body: BlockStatement[279,349]
      body: ReturnStatement[282,347]
        argument: MemberExpression[289,346]
          object: ObjectExpression[289,340]
            properties[0]: Property[291,323] kind="init"
              key: Identifier[291,296] name="first"
              value: SequenceExpression[299,322]
                expressions[0]: AssignmentExpression[300,309] operator="="
                  left: Identifier[300,305] name="value"
                  right: Literal[308,309] value=4 raw="4"
                expressions[1]: SequenceExpression[313,321]
                  expressions[0]: Identifier[313,318] name="value"
                  expressions[1]: Literal[320,321] value=5 raw="5"
            properties[1]: Property[325,338] kind="init"
              key: Identifier[325,331] name="second"
              value: Identifier[333,338] name="value"
          property: Identifier[341,346] name="first"
  body[5]: ExpressionStatement[350,406]
    expression: CallExpression[350,405]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments[0]: CallExpression[362,371]
        callee: Identifier[362,368] name="passed"
        arguments: Literal[369,370] value=0 raw="0"
      arguments[1]: CallExpression[373,382]
        callee: Identifier[373,379] name="listed"
        arguments: Literal[380,381] value=0 raw="0"
      arguments[2]: CallExpression[384,392]
        callee: Identifier[384,389] name="keyed"
        arguments: Literal[390,391] value=0 raw="0"
      arguments[3]: CallExpression[394,404]
        callee: MemberExpression[394,402]
          object: Identifier[394,397] name="log"
          property: Identifier[398,402] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function count() {
  log.push(arguments.length);
  return [].join.call(arguments);
}
function passed(value) {
  return count((value = 1, value, 2), value);
}
function listed(value) {
  return [(value = count(), value, 3), value].length;
}
function keyed(value) {
  return { first: (value = 4, value, 5), second: value }.first;
}
console.log(passed(0), listed(0), keyed(0), log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function count(){log.push(arguments.length);return[].join.call(arguments)}function passed(value){return count((value=1,value,2),value)}function listed(value){return[(value=count(),value,3),value].length}function keyed(value){return{first:(value=4,value,5),second:value}.first}console.log(passed(0),listed(0),keyed(0),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function count(){log.push(arguments.length);return[].join.call(arguments)}function passed(e){return count((e=1,2),e)}function listed(e){return[(e=count(),3),e].length}function keyed(e){return{first:(e=4,5),second:e}.first}console.log(passed(0),listed(0),keyed(0),log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function count(){log.push(arguments.length);return[].join.call(arguments)}console.log(function(value){return count((value=1,2),value)}(0),function(value){return[(value=count(),3),value].length}(0),function(value){return{first:(value=4,5),second:value}.first}(0),log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function count() {
	log.push(arguments.length);
	return [].join.call(arguments);
}
function passed(value) {
	return count(((value = 1), (value, 2)), value);
}
function listed(value) {
	return [((value = count()), (value, 3)), value].length;
}
function keyed(value) {
	return { first: ((value = 4), (value, 5)), second: value }.first;
}
console.log(passed(0), listed(0), keyed(0), log.join());

```
