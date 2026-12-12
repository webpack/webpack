## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,23] =[24,25] function[26,34] ([35,36] )[36,37] {[38,39] return[41,47] num[48,49] ;[49,50] }[51,52] ;[52,53] comment[54,148|56,146|54,56]/* function[149,157] name[158,165] ([165,166] name[166,170] )[170,171] {[172,173] return[175,181] [[182,183] +/-[183,184] [[184,185] name[185,189] ==/!=/===/!==[190,193] num[194,195] ,[195,196] null[197,201] ][201,202] ,[202,203] +/-[204,205] [[205,206] name[206,210] ==/!=/===/!==[211,214] num[215,216] ,[216,217] null[218,222] ][222,223] ,[223,224] +/-[225,226] [[226,227] num[227,228] ,[228,229] ...[230,233] [[233,234] name[234,238] ==/!=/===/!==[239,242] num[243,244] ][244,245] ,[245,246] num[247,248] ][248,249] ][249,250] ;[250,251] }[252,253] name[254,261] .[261,262] name[262,265] ([265,266] name[266,270] .[270,271] name[271,280] ([280,281] name[281,288] ([288,289] num[289,290] )[290,291] )[291,292] )[292,293] ;[293,294] end=295
```

## parses: tree

```
Program[0,295] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: AssignmentExpression[0,52] operator="="
      left: MemberExpression[0,23]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,23] name="valueOf"
      right: FunctionExpression[26,52]
        body: BlockStatement[38,52]
          body: ReturnStatement[41,50]
            argument: Literal[48,49] value=7 raw="7"
  body[1]: FunctionDeclaration[149,253]
    id: Identifier[158,165] name="convert"
    params: Identifier[166,170] name="flag"
    body: BlockStatement[172,253]
      body: ReturnStatement[175,251]
        argument: ArrayExpression[182,250]
          elements[0]: UnaryExpression[183,202] prefix operator="+"
            argument: ArrayExpression[184,202]
              elements[0]: BinaryExpression[185,195] operator="==="
                left: Identifier[185,189] name="flag"
                right: Literal[194,195] value=1 raw="1"
              elements[1]: Literal[197,201] raw="null"
          elements[1]: UnaryExpression[204,223] prefix operator="-"
            argument: ArrayExpression[205,223]
              elements[0]: BinaryExpression[206,216] operator="==="
                left: Identifier[206,210] name="flag"
                right: Literal[215,216] value=1 raw="1"
              elements[1]: Literal[218,222] raw="null"
          elements[2]: UnaryExpression[225,249] prefix operator="+"
            argument: ArrayExpression[226,249]
              elements[0]: Literal[227,228] value=0 raw="0"
              elements[1]: SpreadElement[230,245]
                argument: ArrayExpression[233,245]
                  elements: BinaryExpression[234,244] operator="==="
                    left: Identifier[234,238] name="flag"
                    right: Literal[243,244] value=1 raw="1"
              elements[2]: Literal[247,248] value=1 raw="1"
  body[2]: ExpressionStatement[254,294]
    expression: CallExpression[254,293]
      callee: MemberExpression[254,265]
        object: Identifier[254,261] name="console"
        property: Identifier[262,265] name="log"
      arguments: CallExpression[266,292]
        callee: MemberExpression[266,280]
          object: Identifier[266,270] name="JSON"
          property: Identifier[271,280] name="stringify"
        arguments: CallExpression[281,291]
          callee: Identifier[281,288] name="convert"
          arguments: Literal[289,290] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.valueOf =
  function() {
    return 7;
  };
function convert(flag) {
  return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify"}: code

```
Array.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,...[flag===1],1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{}}: code

```
Array.prototype.valueOf=function(){return 7};function convert(n){return[+[n===1,null],-[n===1,null],+[0,n===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
Array.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"copy"}: code

```
Array.prototype.valueOf = function () {
	return 7;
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
