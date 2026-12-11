## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[25,26] function[27,35] ([36,37] )[37,38] {[39,40] return[42,48] num[49,50] ;[50,51] }[52,53] ;[53,54] comment[55,149|57,147|55,57]/* function[150,158] name[159,166] ([166,167] name[167,171] )[171,172] {[173,174] return[176,182] [[183,184] +/-[184,185] [[185,186] name[186,190] ==/!=/===/!==[191,194] num[195,196] ,[196,197] null[198,202] ][202,203] ,[203,204] +/-[205,206] [[206,207] name[207,211] ==/!=/===/!==[212,215] num[216,217] ,[217,218] null[219,223] ][223,224] ,[224,225] +/-[226,227] [[227,228] num[228,229] ,[229,230] ...[231,234] [[234,235] name[235,239] ==/!=/===/!==[240,243] num[244,245] ][245,246] ,[246,247] num[248,249] ][249,250] ][250,251] ;[251,252] }[253,254] name[255,262] .[262,263] name[263,266] ([266,267] name[267,271] .[271,272] name[272,281] ([281,282] name[282,289] ([289,290] num[290,291] )[291,292] )[292,293] )[293,294] ;[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: ExpressionStatement[0,54]
    expression: AssignmentExpression[0,53] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="valueOf"
      right: FunctionExpression[27,53]
        body: BlockStatement[39,53]
          body: ReturnStatement[42,51]
            argument: Literal[49,50] value=7 raw="7"
  body[1]: FunctionDeclaration[150,254]
    id: Identifier[159,166] name="convert"
    params: Identifier[167,171] name="flag"
    body: BlockStatement[173,254]
      body: ReturnStatement[176,252]
        argument: ArrayExpression[183,251]
          elements[0]: UnaryExpression[184,203] prefix operator="+"
            argument: ArrayExpression[185,203]
              elements[0]: BinaryExpression[186,196] operator="==="
                left: Identifier[186,190] name="flag"
                right: Literal[195,196] value=1 raw="1"
              elements[1]: Literal[198,202] raw="null"
          elements[1]: UnaryExpression[205,224] prefix operator="-"
            argument: ArrayExpression[206,224]
              elements[0]: BinaryExpression[207,217] operator="==="
                left: Identifier[207,211] name="flag"
                right: Literal[216,217] value=1 raw="1"
              elements[1]: Literal[219,223] raw="null"
          elements[2]: UnaryExpression[226,250] prefix operator="+"
            argument: ArrayExpression[227,250]
              elements[0]: Literal[228,229] value=0 raw="0"
              elements[1]: SpreadElement[231,246]
                argument: ArrayExpression[234,246]
                  elements: BinaryExpression[235,245] operator="==="
                    left: Identifier[235,239] name="flag"
                    right: Literal[244,245] value=1 raw="1"
              elements[2]: Literal[248,249] value=1 raw="1"
  body[2]: ExpressionStatement[255,295]
    expression: CallExpression[255,294]
      callee: MemberExpression[255,266]
        object: Identifier[255,262] name="console"
        property: Identifier[263,266] name="log"
      arguments: CallExpression[267,293]
        callee: MemberExpression[267,281]
          object: Identifier[267,271] name="JSON"
          property: Identifier[272,281] name="stringify"
        arguments: CallExpression[282,292]
          callee: Identifier[282,289] name="convert"
          arguments: Literal[290,291] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.prototype.valueOf =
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
Object.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,...[flag===1],1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{}}: code

```
Object.prototype.valueOf=function(){return 7};function convert(n){return[+[n===1,null],-[n===1,null],+[0,n===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
Object.prototype.valueOf=function(){return 7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"copy"}: code

```
Object.prototype.valueOf = function () {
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
