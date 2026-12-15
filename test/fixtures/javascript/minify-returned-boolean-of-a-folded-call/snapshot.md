## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] return[25,31] name[32,37] ==/!=/===/!==[38,40] null[41,45] ;[45,46] }[47,48] function[49,57] name[58,63] ([63,64] name[64,69] )[69,70] {[71,72] return[74,80] name[81,86] </>/<=/>=[87,88] num[89,90] ;[90,91] }[92,93] function[94,102] name[103,108] ([108,109] name[109,114] )[114,115] {[116,117] if[119,121] ([122,123] name[123,128] ==/!=/===/!==[129,131] null[132,136] ||[137,139] name[140,145] ([145,146] name[146,151] )[151,152] )[152,153] {[154,155] return[158,164] true[165,169] ;[169,170] }[172,173] return[175,181] false[182,187] ;[187,188] }[189,190] function[191,199] name[200,207] ([207,208] name[208,213] )[213,214] {[215,216] if[218,220] ([221,222] name[222,227] &&[228,230] name[231,236] ([236,237] name[237,242] )[242,243] )[243,244] return[245,251] true[252,256] ;[256,257] return[259,265] false[266,271] ;[271,272] }[273,274] function[275,283] name[284,292] ([292,293] name[293,298] )[298,299] {[300,301] if[303,305] ([306,307] name[307,312] &&[313,315] name[316,321] .[321,322] name[322,328] )[328,329] return[330,336] true[337,341] ;[341,342] return[344,350] false[351,356] ;[356,357] }[358,359] name[360,367] .[367,368] name[368,371] ([371,372] name[372,377] ([377,378] num[378,379] )[379,380] ,[380,381] name[382,387] ([387,388] null[388,392] )[392,393] ,[393,394] name[395,402] ([402,403] num[403,404] )[404,405] ,[405,406] name[407,414] ([414,415] num[415,416] )[416,417] ,[417,418] name[419,427] ([427,428] string[428,431|429,430]="a" )[431,432] ,[432,433] name[434,442] ([442,443] string[443,445|444,444]="" )[445,446] )[446,447] ;[447,448] end=449
```

## parses: tree

```
Program[0,449] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,14] name="isSet"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,48]
      body: ReturnStatement[25,46]
        argument: BinaryExpression[32,45] operator="!="
          left: Identifier[32,37] name="value"
          right: Literal[41,45] raw="null"
  body[1]: FunctionDeclaration[49,93]
    id: Identifier[58,63] name="isLow"
    params: Identifier[64,69] name="value"
    body: BlockStatement[71,93]
      body: ReturnStatement[74,91]
        argument: BinaryExpression[81,90] operator="<"
          left: Identifier[81,86] name="value"
          right: Literal[89,90] value=5 raw="5"
  body[2]: FunctionDeclaration[94,190]
    id: Identifier[103,108] name="isKey"
    params: Identifier[109,114] name="value"
    body: BlockStatement[116,190]
      body[0]: IfStatement[119,173]
        test: LogicalExpression[123,152] operator="||"
          left: BinaryExpression[123,136] operator="=="
            left: Identifier[123,128] name="value"
            right: Literal[132,136] raw="null"
          right: CallExpression[140,152]
            callee: Identifier[140,145] name="isSet"
            arguments: Identifier[146,151] name="value"
        consequent: BlockStatement[154,173]
          body: ReturnStatement[158,170]
            argument: Literal[165,169] value=true raw="true"
      body[1]: ReturnStatement[175,188]
        argument: Literal[182,187] value=false raw="false"
  body[3]: FunctionDeclaration[191,274]
    id: Identifier[200,207] name="isSmall"
    params: Identifier[208,213] name="value"
    body: BlockStatement[215,274]
      body[0]: IfStatement[218,257]
        test: LogicalExpression[222,243] operator="&&"
          left: Identifier[222,227] name="value"
          right: CallExpression[231,243]
            callee: Identifier[231,236] name="isLow"
            arguments: Identifier[237,242] name="value"
        consequent: ReturnStatement[245,257]
          argument: Literal[252,256] value=true raw="true"
      body[1]: ReturnStatement[259,272]
        argument: Literal[266,271] value=false raw="false"
  body[4]: FunctionDeclaration[275,359]
    id: Identifier[284,292] name="isTruthy"
    params: Identifier[293,298] name="value"
    body: BlockStatement[300,359]
      body[0]: IfStatement[303,342]
        test: LogicalExpression[307,328] operator="&&"
          left: Identifier[307,312] name="value"
          right: MemberExpression[316,328]
            object: Identifier[316,321] name="value"
            property: Identifier[322,328] name="length"
        consequent: ReturnStatement[330,342]
          argument: Literal[337,341] value=true raw="true"
      body[1]: ReturnStatement[344,357]
        argument: Literal[351,356] value=false raw="false"
  body[5]: ExpressionStatement[360,448]
    expression: CallExpression[360,447]
      callee: MemberExpression[360,371]
        object: Identifier[360,367] name="console"
        property: Identifier[368,371] name="log"
      arguments[0]: CallExpression[372,380]
        callee: Identifier[372,377] name="isKey"
        arguments: Literal[378,379] value=1 raw="1"
      arguments[1]: CallExpression[382,393]
        callee: Identifier[382,387] name="isKey"
        arguments: Literal[388,392] raw="null"
      arguments[2]: CallExpression[395,405]
        callee: Identifier[395,402] name="isSmall"
        arguments: Literal[403,404] value=3 raw="3"
      arguments[3]: CallExpression[407,417]
        callee: Identifier[407,414] name="isSmall"
        arguments: Literal[415,416] value=9 raw="9"
      arguments[4]: CallExpression[419,432]
        callee: Identifier[419,427] name="isTruthy"
        arguments: Literal[428,431] value="a" raw="\"a\""
      arguments[5]: CallExpression[434,446]
        callee: Identifier[434,442] name="isTruthy"
        arguments: Literal[443,445] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
function isSet(value) {
  return value != null;
}
function isLow(value) {
  return value < 5;
}
function isKey(value) {
  if (value == null || isSet(value)) {
    return true;
  }
  return false;
}
function isSmall(value) {
  if (value && isLow(value)) return true;
  return false;
}
function isTruthy(value) {
  if (value && value.length) return true;
  return false;
}
console.log(
  isKey(1),
  isKey(null),
  isSmall(3),
  isSmall(9),
  isTruthy("a"),
  isTruthy("")
);
```

## prints {"mode":"minify"}: code

```
function isSet(value){return value!=null}function isLow(value){return value<5}function isKey(value){if(value==null||isSet(value)){return true}return false}function isSmall(value){if(value&&isLow(value))return true;return false}function isTruthy(value){if(value&&value.length)return true;return false}console.log(isKey(1),isKey(null),isSmall(3),isSmall(9),isTruthy("a"),isTruthy(""));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function isKey(value){return!!(value==null||value!=null)}function isSmall(value){return!!(value&&value<5)}function isTruthy(value){return!!(value&&value.length)}console.log(isKey(1),isKey(null),isSmall(3),isSmall(9),isTruthy("a"),isTruthy(""));
```

## prints {"mode":"copy"}: code

```
function isSet(value) {
	return value != null;
}
function isLow(value) {
	return value < 5;
}
function isKey(value) {
	if (value == null || isSet(value)) {
		return true;
	}
	return false;
}
function isSmall(value) {
	if (value && isLow(value)) return true;
	return false;
}
function isTruthy(value) {
	if (value && value.length) return true;
	return false;
}
console.log(isKey(1), isKey(null), isSmall(3), isSmall(9), isTruthy("a"), isTruthy(""));

```
