## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[21,22] function[23,31] ([32,33] )[33,34] {[35,36] return[38,44] string[45,48|46,47]="7" ;[48,49] }[50,51] ;[51,52] comment[53,147|55,145|53,55]/* function[148,156] name[157,164] ([164,165] name[165,169] )[169,170] {[171,172] return[174,180] [[181,182] +/-[182,183] [[183,184] name[184,188] ==/!=/===/!==[189,192] num[193,194] ,[194,195] null[196,200] ][200,201] ,[201,202] +/-[203,204] [[204,205] name[205,209] ==/!=/===/!==[210,213] num[214,215] ,[215,216] null[217,221] ][221,222] ,[222,223] +/-[224,225] [[225,226] num[226,227] ,[227,228] ...[229,232] [[232,233] name[233,237] ==/!=/===/!==[238,241] num[242,243] ][243,244] ,[244,245] num[246,247] ][247,248] ][248,249] ;[249,250] }[251,252] name[253,260] .[260,261] name[261,264] ([264,265] name[265,269] .[269,270] name[270,279] ([279,280] name[280,287] ([287,288] num[288,289] )[289,290] )[290,291] )[291,292] ;[292,293] end=294
```

## parses: tree

```
Program[0,294] sourceType="module"
  body[0]: ExpressionStatement[0,52]
    expression: AssignmentExpression[0,51] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: FunctionExpression[23,51]
        body: BlockStatement[35,51]
          body: ReturnStatement[38,49]
            argument: Literal[45,48] value="7" raw="\"7\""
  body[1]: FunctionDeclaration[148,252]
    id: Identifier[157,164] name="convert"
    params: Identifier[165,169] name="flag"
    body: BlockStatement[171,252]
      body: ReturnStatement[174,250]
        argument: ArrayExpression[181,249]
          elements[0]: UnaryExpression[182,201] prefix operator="+"
            argument: ArrayExpression[183,201]
              elements[0]: BinaryExpression[184,194] operator="==="
                left: Identifier[184,188] name="flag"
                right: Literal[193,194] value=1 raw="1"
              elements[1]: Literal[196,200] raw="null"
          elements[1]: UnaryExpression[203,222] prefix operator="-"
            argument: ArrayExpression[204,222]
              elements[0]: BinaryExpression[205,215] operator="==="
                left: Identifier[205,209] name="flag"
                right: Literal[214,215] value=1 raw="1"
              elements[1]: Literal[217,221] raw="null"
          elements[2]: UnaryExpression[224,248] prefix operator="+"
            argument: ArrayExpression[225,248]
              elements[0]: Literal[226,227] value=0 raw="0"
              elements[1]: SpreadElement[229,244]
                argument: ArrayExpression[232,244]
                  elements: BinaryExpression[233,243] operator="==="
                    left: Identifier[233,237] name="flag"
                    right: Literal[242,243] value=1 raw="1"
              elements[2]: Literal[246,247] value=1 raw="1"
  body[2]: ExpressionStatement[253,293]
    expression: CallExpression[253,292]
      callee: MemberExpression[253,264]
        object: Identifier[253,260] name="console"
        property: Identifier[261,264] name="log"
      arguments: CallExpression[265,291]
        callee: MemberExpression[265,279]
          object: Identifier[265,269] name="JSON"
          property: Identifier[270,279] name="stringify"
        arguments: CallExpression[280,290]
          callee: Identifier[280,287] name="convert"
          arguments: Literal[288,289] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.join = function () {
  return "7";
};
function convert(flag) {
  return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify"}: code

```
Array.prototype.join=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,...[flag===1],1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.join=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{}}: code

```
Array.prototype.join=function(){return"7"};function convert(n){return[+[n===1,null],-[n===1,null],+[0,n===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
Array.prototype.join=function(){return"7"};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"copy"}: code

```
Array.prototype.join = function () {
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

## prints {"mode":"minify","compress":{"toplevel":true,"unsafe":false,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
Array.prototype.join=function(){return"7"},console.log(JSON.stringify([+[!0,null],-[!0,null],+[0,!0,1]]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"pristineGlobals":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
Array.prototype.join=function(){return"7"},console.log(JSON.stringify([+[!0,null],-[!0,null],+[0,...[!0],1]]));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"module":false,"sourceType":"module"}: code

```
Array.prototype.join=function(){return"7"};console.log(JSON.stringify([+[!0,null],-[!0,null],+[0,!0,1]]));
```
