## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,34] )[34,35] {[36,37] if[39,41] ([42,43] name[43,48] )[48,49] name[50,55] ([55,56] name[56,61] +/-[62,63] num[64,65] )[65,66] ;[66,67] name[69,72] .[72,73] name[73,77] ([77,78] name[78,83] )[83,84] ;[84,85] return[87,93] name[94,99] ;[99,100] }[101,102] name[103,108] ([108,109] num[109,110] )[110,111] ;[111,112] function[113,121] name[122,127] ([127,128] name[128,133] )[133,134] {[135,136] name[138,141] .[141,142] name[142,146] ([146,147] name[147,152] .[152,153] name[153,157] .[157,158] name[158,164] </>/<=/>=[165,166] num[167,168] )[168,169] ;[169,170] return[172,178] name[179,184] &&[185,187] name[188,193] ([193,194] name[194,199] +/-[200,201] num[202,203] )[203,204] ;[204,205] }[206,207] name[208,211] .[211,212] name[212,216] ([216,217] name[217,222] ([222,223] num[223,224] )[224,225] )[225,226] ;[226,227] function[228,236] name[237,243] ([243,244] name[244,249] )[249,250] {[251,252] return[254,260] name[261,266] ?[267,268] name[269,275] ([275,276] name[276,281] +/-[282,283] num[284,285] )[285,286] +/-[287,288] num[289,290] :[291,292] num[293,294] ;[294,295] }[296,297] name[298,301] .[301,302] name[302,306] ([306,307] name[307,313] ([313,314] num[314,315] )[315,316] ,[316,317] name[318,324] ([324,325] num[325,326] )[326,327] )[327,328] ;[328,329] function[330,338] name[339,345] ([345,346] name[346,351] )[351,352] {[353,354] return[356,362] name[363,368] ?[369,370] name[371,377] ([377,378] name[378,383] +/-[384,385] num[386,387] )[387,388] :[389,390] typeof[391,397] name[398,403] ;[403,404] }[405,406] ([407,408] function[408,416] ([417,418] name[418,423] )[423,424] {[425,426] name[428,431] .[431,432] name[432,436] ([436,437] name[437,443] ([443,444] num[444,445] )[445,446] ,[446,447] name[448,453] )[453,454] ;[454,455] }[456,457] )[457,458] ([458,459] num[459,460] )[460,461] ;[461,462] name[463,470] .[470,471] name[471,474] ([474,475] name[475,478] .[478,479] name[479,483] ([483,484] )[484,485] )[485,486] ;[486,487] end=488
```

## parses: tree

```
Program[0,488] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,102]
    id: Identifier[23,28] name="count"
    params: Identifier[29,34] name="value"
    body: BlockStatement[36,102]
      body[0]: IfStatement[39,67]
        test: Identifier[43,48] name="value"
        consequent: ExpressionStatement[50,67]
          expression: CallExpression[50,66]
            callee: Identifier[50,55] name="count"
            arguments: BinaryExpression[56,65] operator="-"
              left: Identifier[56,61] name="value"
              right: Literal[64,65] value=1 raw="1"
      body[1]: ExpressionStatement[69,85]
        expression: CallExpression[69,84]
          callee: MemberExpression[69,77]
            object: Identifier[69,72] name="log"
            property: Identifier[73,77] name="push"
          arguments: Identifier[78,83] name="value"
      body[2]: ReturnStatement[87,100]
        argument: Identifier[94,99] name="value"
  body[2]: ExpressionStatement[103,112]
    expression: CallExpression[103,111]
      callee: Identifier[103,108] name="count"
      arguments: Literal[109,110] value=2 raw="2"
  body[3]: FunctionDeclaration[113,207]
    id: Identifier[122,127] name="named"
    params: Identifier[128,133] name="value"
    body: BlockStatement[135,207]
      body[0]: ExpressionStatement[138,170]
        expression: CallExpression[138,169]
          callee: MemberExpression[138,146]
            object: Identifier[138,141] name="log"
            property: Identifier[142,146] name="push"
          arguments: BinaryExpression[147,168] operator=">"
            left: MemberExpression[147,164]
              object: MemberExpression[147,157]
                object: Identifier[147,152] name="named"
                property: Identifier[153,157] name="name"
              property: Identifier[158,164] name="length"
            right: Literal[167,168] value=0 raw="0"
      body[1]: ReturnStatement[172,205]
        argument: LogicalExpression[179,204] operator="&&"
          left: Identifier[179,184] name="value"
          right: CallExpression[188,204]
            callee: Identifier[188,193] name="named"
            arguments: BinaryExpression[194,203] operator="-"
              left: Identifier[194,199] name="value"
              right: Literal[202,203] value=1 raw="1"
  body[4]: ExpressionStatement[208,227]
    expression: CallExpression[208,226]
      callee: MemberExpression[208,216]
        object: Identifier[208,211] name="log"
        property: Identifier[212,216] name="push"
      arguments: CallExpression[217,225]
        callee: Identifier[217,222] name="named"
        arguments: Literal[223,224] value=1 raw="1"
  body[5]: FunctionDeclaration[228,297]
    id: Identifier[237,243] name="shared"
    params: Identifier[244,249] name="value"
    body: BlockStatement[251,297]
      body: ReturnStatement[254,295]
        argument: ConditionalExpression[261,294]
          test: Identifier[261,266] name="value"
          consequent: BinaryExpression[269,290] operator="+"
            left: CallExpression[269,286]
              callee: Identifier[269,275] name="shared"
              arguments: BinaryExpression[276,285] operator="-"
                left: Identifier[276,281] name="value"
                right: Literal[284,285] value=1 raw="1"
            right: Literal[289,290] value=1 raw="1"
          alternate: Literal[293,294] value=0 raw="0"
  body[6]: ExpressionStatement[298,329]
    expression: CallExpression[298,328]
      callee: MemberExpression[298,306]
        object: Identifier[298,301] name="log"
        property: Identifier[302,306] name="push"
      arguments[0]: CallExpression[307,316]
        callee: Identifier[307,313] name="shared"
        arguments: Literal[314,315] value=2 raw="2"
      arguments[1]: CallExpression[318,327]
        callee: Identifier[318,324] name="shared"
        arguments: Literal[325,326] value=3 raw="3"
  body[7]: FunctionDeclaration[330,406]
    id: Identifier[339,345] name="shadow"
    params: Identifier[346,351] name="value"
    body: BlockStatement[353,406]
      body: ReturnStatement[356,404]
        argument: ConditionalExpression[363,403]
          test: Identifier[363,368] name="value"
          consequent: CallExpression[371,388]
            callee: Identifier[371,377] name="shadow"
            arguments: BinaryExpression[378,387] operator="-"
              left: Identifier[378,383] name="value"
              right: Literal[386,387] value=1 raw="1"
          alternate: UnaryExpression[391,403] prefix operator="typeof"
            argument: Identifier[398,403] name="count"
  body[8]: ExpressionStatement[407,462]
    expression: CallExpression[407,461]
      callee: FunctionExpression[408,457]
        params: Identifier[418,423] name="count"
        body: BlockStatement[425,457]
          body: ExpressionStatement[428,455]
            expression: CallExpression[428,454]
              callee: MemberExpression[428,436]
                object: Identifier[428,431] name="log"
                property: Identifier[432,436] name="push"
              arguments[0]: CallExpression[437,446]
                callee: Identifier[437,443] name="shadow"
                arguments: Literal[444,445] value=1 raw="1"
              arguments[1]: Identifier[448,453] name="count"
      arguments: Literal[459,460] value=7 raw="7"
  body[9]: ExpressionStatement[463,487]
    expression: CallExpression[463,486]
      callee: MemberExpression[463,474]
        object: Identifier[463,470] name="console"
        property: Identifier[471,474] name="log"
      arguments: CallExpression[475,485]
        callee: MemberExpression[475,483]
          object: Identifier[475,478] name="log"
          property: Identifier[479,483] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function count(value) {
  if (value) count(value - 1);
  log.push(value);
  return value;
}
count(2);
function named(value) {
  log.push(named.name.length > 0);
  return value && named(value - 1);
}
log.push(named(1));
function shared(value) {
  return value ? shared(value - 1) + 1 : 0;
}
log.push(shared(2), shared(3));
function shadow(value) {
  return value ? shadow(value - 1) : typeof count;
}
(
  function (count) {
    log.push(shadow(1), count);
  }
)(7);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function count(value){if(value)count(value-1);log.push(value);return value}count(2);function named(value){log.push(named.name.length>0);return value&&named(value-1)}log.push(named(1));function shared(value){return value?shared(value-1)+1:0}log.push(shared(2),shared(3));function shadow(value){return value?shadow(value-1):typeof count}(function(count){log.push(shadow(1),count)})(7);console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script"}: code

```
var log=[];function shared(value){return value?shared(value-1)+1:0}!function count(value){return value&&count(value-1),log.push(value),value}(2),log.push(function named(value){return log.push(named.name.length>0),value&&named(value-1)}(1)),log.push(shared(2),shared(3)),log.push(function shadow(value){return value?shadow(value-1):"function"}(1),7),console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script"}: code

```
var log=[];function shared(u){return u?shared(u-1)+1:0}!function count(u){return u&&count(u-1),log.push(u),u}(2),log.push(function named(u){return log.push(named.name.length>0),u&&named(u-1)}(1)),log.push(shared(2),shared(3)),log.push(function shadow(u){return u?shadow(u-1):"function"}(1),7),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"script"}: code

```
var log=[];function count(u){return u&&count(u-1),log.push(u),u}function named(u){return log.push(named.name.length>0),u&&named(u-1)}function shared(u){return u?shared(u-1)+1:0}function shadow(u){return u?shadow(u-1):typeof count}count(2),log.push(named(1)),log.push(shared(2),shared(3)),log.push(shadow(1),7),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function count(value) {
	if (value) count(value - 1);
	log.push(value);
	return value;
}
count(2);
function named(value) {
	log.push(named.name.length > 0);
	return value && named(value - 1);
}
log.push(named(1));
function shared(value) {
	return value ? shared(value - 1) + 1 : 0;
}
log.push(shared(2), shared(3));
function shadow(value) {
	return value ? shadow(value - 1) : typeof count;
}
(function (count) {
	log.push(shadow(1), count);
})(7);
console.log(log.join());

```
