## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,86|16,86|14,16]// comment[87,134|89,134|87,89]// ([135,136] function[136,144] ([145,146] name[146,153] )[153,154] {[155,156] name[158,165] .[165,166] name[166,173] =[174,175] name[176,183] ;[183,184] var[186,189] name[190,195] =[196,197] name[198,203] ;[203,204] function[206,214] name[215,223] ([223,224] name[224,228] ,[228,229] name[230,235] ,[235,236] name[237,244] )[244,245] {[246,247] name[250,253] .[253,254] name[254,258] ([258,259] string[259,268|260,267]="length " +/-[269,270] name[271,275] )[275,276] ;[276,277] return[280,286] ([287,288] ([288,289] name[289,294] +/-[295,296] name[297,304] )[304,305] *[306,307] num[308,309] )[309,310] /[311,312] num[313,314] +/-[315,316] name[317,324] ;[324,325] }[327,328] function[330,338] name[339,346] ([346,347] name[347,351] )[351,352] {[353,354] return[357,363] new[364,367] name[368,373] ([373,374] name[374,382] ([382,383] name[383,387] ,[387,388] num[389,390] ,[390,391] num[392,393] )[393,394] )[394,395] ;[395,396] }[398,399] name[401,404] .[404,405] name[405,409] ([409,410] name[410,417] .[417,418] name[418,425] ([425,426] string[426,432|427,431]="abcd" )[432,433] .[433,434] name[434,440] )[440,441] ;[441,442] }[443,444] )[444,445] ([445,446] {[446,447] }[447,448] )[448,449] ;[449,450] name[451,458] .[458,459] name[459,462] ([462,463] name[463,466] .[466,467] name[467,471] ([471,472] )[472,473] )[473,474] ;[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[135,450]
    expression: CallExpression[135,449]
      callee: FunctionExpression[136,444]
        params: Identifier[146,153] name="exports"
        body: BlockStatement[155,444]
          body[0]: ExpressionStatement[158,184]
            expression: AssignmentExpression[158,183] operator="="
              left: MemberExpression[158,173]
                object: Identifier[158,165] name="exports"
                property: Identifier[166,173] name="toBytes"
              right: Identifier[176,183] name="toBytes"
          body[1]: VariableDeclaration[186,204] kind="var"
            declarations: VariableDeclarator[190,203]
              id: Identifier[190,195] name="Bytes"
              init: Identifier[198,203] name="Array"
          body[2]: FunctionDeclaration[206,328]
            id: Identifier[215,223] name="lengthOf"
            params[0]: Identifier[224,228] name="text"
            params[1]: Identifier[230,235] name="valid"
            params[2]: Identifier[237,244] name="padding"
            body: BlockStatement[246,328]
              body[0]: ExpressionStatement[250,277]
                expression: CallExpression[250,276]
                  callee: MemberExpression[250,258]
                    object: Identifier[250,253] name="log"
                    property: Identifier[254,258] name="push"
                  arguments: BinaryExpression[259,275] operator="+"
                    left: Literal[259,268] value="length " raw="\"length \""
                    right: Identifier[271,275] name="text"
              body[1]: ReturnStatement[280,325]
                argument: BinaryExpression[287,324] operator="-"
                  left: BinaryExpression[287,314] operator="/"
                    left: BinaryExpression[288,309] operator="*"
                      left: BinaryExpression[289,304] operator="+"
                        left: Identifier[289,294] name="valid"
                        right: Identifier[297,304] name="padding"
                      right: Literal[308,309] value=3 raw="3"
                    right: Literal[313,314] value=4 raw="4"
                  right: Identifier[317,324] name="padding"
          body[3]: FunctionDeclaration[330,399]
            id: Identifier[339,346] name="toBytes"
            params: Identifier[347,351] name="text"
            body: BlockStatement[353,399]
              body: ReturnStatement[357,396]
                argument: NewExpression[364,395]
                  callee: Identifier[368,373] name="Bytes"
                  arguments: CallExpression[374,394]
                    callee: Identifier[374,382] name="lengthOf"
                    arguments[0]: Identifier[383,387] name="text"
                    arguments[1]: Literal[389,390] value=4 raw="4"
                    arguments[2]: Literal[392,393] value=0 raw="0"
          body[4]: ExpressionStatement[401,442]
            expression: CallExpression[401,441]
              callee: MemberExpression[401,409]
                object: Identifier[401,404] name="log"
                property: Identifier[405,409] name="push"
              arguments: MemberExpression[410,440]
                object: CallExpression[410,433]
                  callee: MemberExpression[410,425]
                    object: Identifier[410,417] name="exports"
                    property: Identifier[418,425] name="toBytes"
                  arguments: Literal[426,432] value="abcd" raw="\"abcd\""
                property: Identifier[434,440] name="length"
      arguments: ObjectExpression[446,448]
  body[2]: ExpressionStatement[451,475]
    expression: CallExpression[451,474]
      callee: MemberExpression[451,462]
        object: Identifier[451,458] name="console"
        property: Identifier[459,462] name="log"
      arguments: CallExpression[463,473]
        callee: MemberExpression[463,471]
          object: Identifier[463,466] name="log"
          property: Identifier[467,471] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
(
  function(exports) {
    exports.toBytes = toBytes;
    var Bytes = Array;
    function lengthOf(text, valid, padding) {
      log.push("length " + text);
      return (valid + padding) * 3 / 4 - padding;
    }
    function toBytes(text) {
      return new Bytes(lengthOf(text, 4, 0));
    }
    log.push(exports.toBytes("abcd").length);
  }
)({});
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];(function(exports){exports.toBytes=toBytes;var Bytes=Array;function lengthOf(text,valid,padding){log.push("length "+text);return(valid+padding)*3/4-padding}function toBytes(text){return new Bytes(lengthOf(text,4,0))}log.push(exports.toBytes("abcd").length)})({});console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];(function(exports){exports.toBytes=function(text){return new Bytes((log.push("length "+text),3))};var Bytes=Array;log.push(exports.toBytes("abcd").length)})({});console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];(function(exports){exports.toBytes=function(text){return new Bytes((log.push(`length `+text),3))};var Bytes=Array;log.push(exports.toBytes(`abcd`).length)})({});console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
// Read before its declaration, a function moves there with the function
// it reads once, declared after that read too.
(function (exports) {
	exports.toBytes = toBytes;
	var Bytes = Array;
	function lengthOf(text, valid, padding) {
		log.push("length " + text);
		return ((valid + padding) * 3) / 4 - padding;
	}
	function toBytes(text) {
		return new Bytes(lengthOf(text, 4, 0));
	}
	log.push(exports.toBytes("abcd").length);
})({});
console.log(log.join());

```
