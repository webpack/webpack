## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,25] =[26,27] {[28,29] name[31,38] ([38,39] )[39,40] {[41,42] return[45,51] num[52,53] ;[53,54] }[56,57] }[58,59] ;[59,60] comment[61,155|63,153|61,63]/* function[156,164] name[165,172] ([172,173] name[173,177] )[177,178] {[179,180] return[182,188] [[189,190] +/-[190,191] [[191,192] name[192,196] ==/!=/===/!==[197,200] num[201,202] ,[202,203] null[204,208] ][208,209] ,[209,210] +/-[211,212] [[212,213] name[213,217] ==/!=/===/!==[218,221] num[222,223] ,[223,224] null[225,229] ][229,230] ,[230,231] +/-[232,233] [[233,234] num[234,235] ,[235,236] ...[237,240] [[240,241] name[241,245] ==/!=/===/!==[246,249] num[250,251] ][251,252] ,[252,253] num[254,255] ][255,256] ][256,257] ;[257,258] }[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,277] .[277,278] name[278,287] ([287,288] name[288,295] ([295,296] num[296,297] )[297,298] )[298,299] )[299,300] ;[300,301] end=302
```

## parses: tree

```
Program[0,302] sourceType="module"
  body[0]: ExpressionStatement[0,60]
    expression: AssignmentExpression[0,59] operator="="
      left: MemberExpression[0,25]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,25] name="__proto__"
      right: ObjectExpression[28,59]
        properties: Property[31,57] method kind="init"
          key: Identifier[31,38] name="valueOf"
          value: FunctionExpression[38,57]
            body: BlockStatement[41,57]
              body: ReturnStatement[45,54]
                argument: Literal[52,53] value=7 raw="7"
  body[1]: FunctionDeclaration[156,260]
    id: Identifier[165,172] name="convert"
    params: Identifier[173,177] name="flag"
    body: BlockStatement[179,260]
      body: ReturnStatement[182,258]
        argument: ArrayExpression[189,257]
          elements[0]: UnaryExpression[190,209] prefix operator="+"
            argument: ArrayExpression[191,209]
              elements[0]: BinaryExpression[192,202] operator="==="
                left: Identifier[192,196] name="flag"
                right: Literal[201,202] value=1 raw="1"
              elements[1]: Literal[204,208] raw="null"
          elements[1]: UnaryExpression[211,230] prefix operator="-"
            argument: ArrayExpression[212,230]
              elements[0]: BinaryExpression[213,223] operator="==="
                left: Identifier[213,217] name="flag"
                right: Literal[222,223] value=1 raw="1"
              elements[1]: Literal[225,229] raw="null"
          elements[2]: UnaryExpression[232,256] prefix operator="+"
            argument: ArrayExpression[233,256]
              elements[0]: Literal[234,235] value=0 raw="0"
              elements[1]: SpreadElement[237,252]
                argument: ArrayExpression[240,252]
                  elements: BinaryExpression[241,251] operator="==="
                    left: Identifier[241,245] name="flag"
                    right: Literal[250,251] value=1 raw="1"
              elements[2]: Literal[254,255] value=1 raw="1"
  body[2]: ExpressionStatement[261,301]
    expression: CallExpression[261,300]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments: CallExpression[273,299]
        callee: MemberExpression[273,287]
          object: Identifier[273,277] name="JSON"
          property: Identifier[278,287] name="stringify"
        arguments: CallExpression[288,298]
          callee: Identifier[288,295] name="convert"
          arguments: Literal[296,297] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.__proto__ =
  {
    valueOf() {
      return 7;
    }
  };
function convert(flag) {
  return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify"}: code

```
Array.prototype.__proto__={valueOf(){return 7}};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,...[flag===1],1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype.__proto__={valueOf:()=>7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{}}: code

```
Array.prototype.__proto__={valueOf:()=>7};function convert(l){return[+[l===1,null],-[l===1,null],+[0,l===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":false}: code

```
Array.prototype.__proto__={valueOf:()=>7};function convert(flag){return[+[flag===1,null],-[flag===1,null],+[0,flag===1,1]]}console.log(JSON.stringify(convert(1)));
```

## prints {"mode":"copy"}: code

```
Array.prototype.__proto__ = {
	valueOf() {
		return 7;
	}
};
/**
 * @param {number} flag a runtime value
 * @returns {number[]} the numeric conversions
 */
function convert(flag) {
	return [+[flag === 1, null], -[flag === 1, null], +[0, ...[flag === 1], 1]];
}
console.log(JSON.stringify(convert(1)));

```
