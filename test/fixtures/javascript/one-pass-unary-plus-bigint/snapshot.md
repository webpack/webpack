## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] return[26,32] num[33,34] +/-[35,36] +/-[37,38] ([38,39] name[39,40] *[41,42] name[43,44] )[44,45] ;[45,46] }[47,48] if[49,51] ([52,53] typeof[53,59] name[60,66] ==/!=/===/!==[67,70] string[71,81|72,80]="function" )[81,82] {[83,84] try[86,89] {[90,91] name[94,101] ([101,102] name[102,108] ([108,109] num[109,110] )[110,111] ,[111,112] {[113,114] name[118,125] ([125,126] )[126,127] {[128,129] name[134,141] .[141,142] name[142,145] ([145,146] string[146,154|147,153]="coerce" )[154,155] ;[155,156] return[161,167] name[168,174] ([174,175] num[175,176] )[176,177] ;[177,178] }[182,183] }[186,187] )[187,188] ;[188,189] }[191,192] catch[193,198] ([199,200] name[200,201] )[201,202] {[203,204] name[207,214] .[214,215] name[215,218] ([218,219] name[219,220] .[220,221] name[221,225] )[225,226] ;[226,227] }[229,230] }[231,232] name[233,240] .[240,241] name[241,244] ([244,245] name[245,252] ([252,253] num[253,254] ,[254,255] num[256,257] )[257,258] )[258,259] ;[259,260] function[261,269] name[270,284] ([284,285] name[285,290] )[290,291] {[292,293] return[295,301] num[302,303] +/-[304,305] +/-[306,307] ([307,308] num[308,309] *[310,311] name[312,317] )[317,318] ;[318,319] }[320,321] name[322,329] .[329,330] name[330,333] ([333,334] name[334,348] ([348,349] num[349,350] )[350,351] )[351,352] ;[352,353] end=354
```

## parses: tree

```
Program[0,354] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,16] name="product"
    params[0]: Identifier[17,18] name="a"
    params[1]: Identifier[20,21] name="b"
    body: BlockStatement[23,48]
      body: ReturnStatement[26,46]
        argument: BinaryExpression[33,45] operator="+"
          left: Literal[33,34] value=1 raw="1"
          right: UnaryExpression[37,45] prefix operator="+"
            argument: BinaryExpression[39,44] operator="*"
              left: Identifier[39,40] name="a"
              right: Identifier[43,44] name="b"
  body[1]: IfStatement[49,232]
    test: BinaryExpression[53,81] operator="==="
      left: UnaryExpression[53,66] prefix operator="typeof"
        argument: Identifier[60,66] name="BigInt"
      right: Literal[71,81] value="function" raw="\"function\""
    consequent: BlockStatement[83,232]
      body: TryStatement[86,230]
        block: BlockStatement[90,192]
          body: ExpressionStatement[94,189]
            expression: CallExpression[94,188]
              callee: Identifier[94,101] name="product"
              arguments[0]: CallExpression[102,111]
                callee: Identifier[102,108] name="BigInt"
                arguments: Literal[109,110] value=2 raw="2"
              arguments[1]: ObjectExpression[113,187]
                properties: Property[118,183] method kind="init"
                  key: Identifier[118,125] name="valueOf"
                  value: FunctionExpression[125,183]
                    body: BlockStatement[128,183]
                      body[0]: ExpressionStatement[134,156]
                        expression: CallExpression[134,155]
                          callee: MemberExpression[134,145]
                            object: Identifier[134,141] name="console"
                            property: Identifier[142,145] name="log"
                          arguments: Literal[146,154] value="coerce" raw="\"coerce\""
                      body[1]: ReturnStatement[161,178]
                        argument: CallExpression[168,177]
                          callee: Identifier[168,174] name="BigInt"
                          arguments: Literal[175,176] value=3 raw="3"
        handler: CatchClause[193,230]
          param: Identifier[200,201] name="e"
          body: BlockStatement[203,230]
            body: ExpressionStatement[207,227]
              expression: CallExpression[207,226]
                callee: MemberExpression[207,218]
                  object: Identifier[207,214] name="console"
                  property: Identifier[215,218] name="log"
                arguments: MemberExpression[219,225]
                  object: Identifier[219,220] name="e"
                  property: Identifier[221,225] name="name"
  body[2]: ExpressionStatement[233,260]
    expression: CallExpression[233,259]
      callee: MemberExpression[233,244]
        object: Identifier[233,240] name="console"
        property: Identifier[241,244] name="log"
      arguments: CallExpression[245,258]
        callee: Identifier[245,252] name="product"
        arguments[0]: Literal[253,254] value=2 raw="2"
        arguments[1]: Literal[256,257] value=3 raw="3"
  body[3]: FunctionDeclaration[261,321]
    id: Identifier[270,284] name="numericProduct"
    params: Identifier[285,290] name="value"
    body: BlockStatement[292,321]
      body: ReturnStatement[295,319]
        argument: BinaryExpression[302,318] operator="+"
          left: Literal[302,303] value=1 raw="1"
          right: UnaryExpression[306,318] prefix operator="+"
            argument: BinaryExpression[308,317] operator="*"
              left: Literal[308,309] value=2 raw="2"
              right: Identifier[312,317] name="value"
  body[4]: ExpressionStatement[322,353]
    expression: CallExpression[322,352]
      callee: MemberExpression[322,333]
        object: Identifier[322,329] name="console"
        property: Identifier[330,333] name="log"
      arguments: CallExpression[334,351]
        callee: Identifier[334,348] name="numericProduct"
        arguments: Literal[349,350] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function product(a, b) {
  return 1 + +(a * b);
}
if (typeof BigInt === "function") {
  try {
    product(
      BigInt(2),
      {
        valueOf() {
          console.log("coerce");
          return BigInt(3);
        }
      }
    );
  } catch (e) {
    console.log(e.name);
  }
}
console.log(product(2, 3));
function numericProduct(value) {
  return 1 + +(2 * value);
}
console.log(numericProduct(3));
```

## prints {"mode":"minify"}: code

```
function product(a,b){return 1+ +(a*b)}if(typeof BigInt==="function"){try{product(BigInt(2),{valueOf(){console.log("coerce");return BigInt(3)}})}catch(e){console.log(e.name)}}console.log(product(2,3));function numericProduct(value){return 1+ +(2*value)}console.log(numericProduct(3));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function product(a,b){return+(a*b)+1}if("function"==typeof BigInt)try{product(BigInt(2),{valueOf:()=>(console.log("coerce"),BigInt(3))})}catch(e){console.log(e.name)}console.log(product(2,3));function numericProduct(value){return+2*value+1}console.log(numericProduct(3));
```

## prints {"mode":"copy"}: code

```
function product(a, b) {
	return 1 + +(a * b);
}
if (typeof BigInt === "function") {
	try {
		product(BigInt(2), {
			valueOf() {
				console.log("coerce");
				return BigInt(3);
			}
		});
	} catch (e) {
		console.log(e.name);
	}
}
console.log(product(2, 3));
function numericProduct(value) {
	return 1 + +(2 * value);
}
console.log(numericProduct(3));

```
