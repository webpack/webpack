## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] return[42,48] string[49,52|50,51]="7" ;[52,53] }[54,55] ;[55,56] comment[57,151|59,149|57,59]/* function[152,160] name[161,168] ([168,169] name[169,173] )[173,174] {[175,176] return[178,184] [[185,186] +/-[186,187] [[187,188] name[188,192] ==/!=/===/!==[193,196] num[197,198] ,[198,199] null[200,204] ][204,205] ,[205,206] +/-[207,208] [[208,209] name[209,213] ==/!=/===/!==[214,217] num[218,219] ,[219,220] null[221,225] ][225,226] ,[226,227] +/-[228,229] [[229,230] num[230,231] ,[231,232] ...[233,236] [[236,237] name[237,241] ==/!=/===/!==[242,245] num[246,247] ][247,248] ,[248,249] num[250,251] ][251,252] ][252,253] ;[253,254] }[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,273] .[273,274] name[274,283] ([283,284] name[284,291] ([291,292] num[292,293] )[293,294] )[294,295] )[295,296] ;[296,297] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
  body[0]: ExpressionStatement[0,56]
    expression: AssignmentExpression[0,55] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,24] name="toString"
      right: FunctionExpression[27,55]
        body: BlockStatement[39,55]
          body: ReturnStatement[42,53]
            argument: Literal[49,52] value="7" raw="\"7\""
  body[1]: FunctionDeclaration[152,256]
    id: Identifier[161,168] name="convert"
    params: Identifier[169,173] name="flag"
    body: BlockStatement[175,256]
      body: ReturnStatement[178,254]
        argument: ArrayExpression[185,253]
          elements[0]: UnaryExpression[186,205] prefix operator="+"
            argument: ArrayExpression[187,205]
              elements[0]: BinaryExpression[188,198] operator="==="
                left: Identifier[188,192] name="flag"
                right: Literal[197,198] value=1 raw="1"
              elements[1]: Literal[200,204] raw="null"
          elements[1]: UnaryExpression[207,226] prefix operator="-"
            argument: ArrayExpression[208,226]
              elements[0]: BinaryExpression[209,219] operator="==="
                left: Identifier[209,213] name="flag"
                right: Literal[218,219] value=1 raw="1"
              elements[1]: Literal[221,225] raw="null"
          elements[2]: UnaryExpression[228,252] prefix operator="+"
            argument: ArrayExpression[229,252]
              elements[0]: Literal[230,231] value=0 raw="0"
              elements[1]: SpreadElement[233,248]
                argument: ArrayExpression[236,248]
                  elements: BinaryExpression[237,247] operator="==="
                    left: Identifier[237,241] name="flag"
                    right: Literal[246,247] value=1 raw="1"
              elements[2]: Literal[250,251] value=1 raw="1"
  body[2]: ExpressionStatement[257,297]
    expression: CallExpression[257,296]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: CallExpression[269,295]
        callee: MemberExpression[269,283]
          object: Identifier[269,273] name="JSON"
          property: Identifier[274,283] name="stringify"
        arguments: CallExpression[284,294]
          callee: Identifier[284,291] name="convert"
          arguments: Literal[292,293] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.toString =
  function() {
    return "7";
  };
function convert(flag) {
  return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify"}: code

```
Array.prototype.toString=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,...[flag===1],1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.toString=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{}}: code

```
Array.prototype.toString=function(){return"7"};function convert(n){return[+[n===1,null],-[n===1,null],+[0,n===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
Array.prototype.toString=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"copy"}: code

```
Array.prototype.toString = function () {
	return "7";
};
/**
 * @param {number} flag an opaque value
 * @returns {number[]} the numeric conversions
 */
function convert(flag) {
	return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));

```
