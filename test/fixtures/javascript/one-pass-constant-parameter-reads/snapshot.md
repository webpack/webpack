## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,113|78,113|76,78]// var[114,117] name[118,121] =[122,123] num[124,125] ;[125,126] ([127,128] function[128,136] ([137,138] name[138,143] )[143,144] {[145,146] return[148,154] name[155,160] [[160,161] name[161,164] ][164,165] ;[165,166] }[167,168] )[168,169] ([169,170] num[170,171] )[171,172] ;[172,173] ([174,175] function[175,183] ([184,185] name[185,190] )[190,191] {[192,193] name[195,200] .[200,201] name[201,207] ;[207,208] name[210,217] .[217,218] name[218,221] ([221,222] typeof[222,228] name[229,234] )[234,235] ;[235,236] }[237,238] )[238,239] ([239,240] string[240,246|241,245]="text" )[246,247] ;[247,248] try[249,252] {[253,254] ([256,257] function[257,265] ([266,267] name[267,272] )[272,273] {[274,275] name[278,283] .[283,284] name[284,291] ;[291,292] }[294,295] )[295,296] ([296,297] null[297,301] )[301,302] ;[302,303] }[304,305] catch[306,311] ([312,313] name[313,318] )[318,319] {[320,321] name[323,330] .[330,331] name[331,334] ([334,335] name[335,340] .[340,341] name[341,345] )[345,346] ;[346,347] }[348,349] comment[350,392|352,392|350,352]// ([393,394] function[394,402] ([403,404] name[404,409] )[409,410] {[411,412] name[414,423] [[423,424] num[424,425] ][425,426] =[427,428] null[429,433] ;[433,434] try[436,439] {[440,441] name[444,449] .[449,450] name[450,451] ;[451,452] }[454,455] catch[456,461] ([462,463] name[463,468] )[468,469] {[470,471] name[474,481] .[481,482] name[482,485] ([485,486] string[486,493|487,492]="threw" )[493,494] ;[494,495] }[497,498] }[499,500] )[500,501] ([501,502] num[502,503] )[503,504] ;[504,505] name[506,513] .[513,514] name[514,517] ([517,518] name[518,521] )[521,522] ;[522,523] end=524
```

## parses: tree

```
Program[0,524] sourceType="module"
  body[0]: VariableDeclaration[114,126] kind="var"
    declarations: VariableDeclarator[118,125]
      id: Identifier[118,121] name="key"
      init: Literal[124,125] value=1 raw="1"
  body[1]: ExpressionStatement[127,173]
    expression: CallExpression[127,172]
      callee: FunctionExpression[128,168]
        params: Identifier[138,143] name="value"
        body: BlockStatement[145,168]
          body: ReturnStatement[148,166]
            argument: MemberExpression[155,165] computed
              object: Identifier[155,160] name="value"
              property: Identifier[161,164] name="key"
      arguments: Literal[170,171] value=3 raw="3"
  body[2]: ExpressionStatement[174,248]
    expression: CallExpression[174,247]
      callee: FunctionExpression[175,238]
        params: Identifier[185,190] name="value"
        body: BlockStatement[192,238]
          body[0]: ExpressionStatement[195,208]
            expression: MemberExpression[195,207]
              object: Identifier[195,200] name="value"
              property: Identifier[201,207] name="length"
          body[1]: ExpressionStatement[210,236]
            expression: CallExpression[210,235]
              callee: MemberExpression[210,221]
                object: Identifier[210,217] name="console"
                property: Identifier[218,221] name="log"
              arguments: UnaryExpression[222,234] prefix operator="typeof"
                argument: Identifier[229,234] name="value"
      arguments: Literal[240,246] value="text" raw="\"text\""
  body[3]: TryStatement[249,349]
    block: BlockStatement[253,305]
      body: ExpressionStatement[256,303]
        expression: CallExpression[256,302]
          callee: FunctionExpression[257,295]
            params: Identifier[267,272] name="value"
            body: BlockStatement[274,295]
              body: ExpressionStatement[278,292]
                expression: MemberExpression[278,291]
                  object: Identifier[278,283] name="value"
                  property: Identifier[284,291] name="missing"
          arguments: Literal[297,301] raw="null"
    handler: CatchClause[306,349]
      param: Identifier[313,318] name="error"
      body: BlockStatement[320,349]
        body: ExpressionStatement[323,347]
          expression: CallExpression[323,346]
            callee: MemberExpression[323,334]
              object: Identifier[323,330] name="console"
              property: Identifier[331,334] name="log"
            arguments: MemberExpression[335,345]
              object: Identifier[335,340] name="error"
              property: Identifier[341,345] name="name"
  body[4]: ExpressionStatement[393,505]
    expression: CallExpression[393,504]
      callee: FunctionExpression[394,500]
        params: Identifier[404,409] name="value"
        body: BlockStatement[411,500]
          body[0]: ExpressionStatement[414,434]
            expression: AssignmentExpression[414,433] operator="="
              left: MemberExpression[414,426] computed
                object: Identifier[414,423] name="arguments"
                property: Literal[424,425] value=0 raw="0"
              right: Literal[429,433] raw="null"
          body[1]: TryStatement[436,498]
            block: BlockStatement[440,455]
              body: ExpressionStatement[444,452]
                expression: MemberExpression[444,451]
                  object: Identifier[444,449] name="value"
                  property: Identifier[450,451] name="x"
            handler: CatchClause[456,498]
              param: Identifier[463,468] name="error"
              body: BlockStatement[470,498]
                body: ExpressionStatement[474,495]
                  expression: CallExpression[474,494]
                    callee: MemberExpression[474,485]
                      object: Identifier[474,481] name="console"
                      property: Identifier[482,485] name="log"
                    arguments: Literal[486,493] value="threw" raw="\"threw\""
      arguments: Literal[502,503] value=3 raw="3"
  body[5]: ExpressionStatement[506,523]
    expression: CallExpression[506,522]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments: Identifier[518,521] name="key"
```

## prints {"mode":"beautify"}: code

```
var key = 1;
(
  function (value) {
    return value[key];
  }
)(3);
(
  function (value) {
    value.length;
    console.log(typeof value);
  }
)("text");
try {
  (
    function (value) {
      value.missing;
    }
  )(null);
} catch (error) {
  console.log(error.name);
}
(
  function (value) {
    arguments[0] = null;
    try {
      value.x;
    } catch (error) {
      console.log("threw");
    }
  }
)(3);
console.log(key);
```

## prints {"mode":"minify"}: code

```
var key=1;(function(value){return value[key]})(3);(function(value){value.length;console.log(typeof value)})("text");try{(function(value){value.missing})(null)}catch(error){console.log(error.name)}(function(value){arguments[0]=null;try{value.x}catch(error){console.log("threw")}})(3);console.log(key);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("string");try{null.missing}catch(error){console.log(error.name)}!function(value){arguments[0]=null;try{value.x}catch(error){console.log("threw")}}(3),console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var key=1;3[key];console.log("string");try{null.missing}catch(error){console.log(error.name)}!function(value){arguments[0]=null;try{value.x}catch(error){console.log("threw")}}(3);console.log(key);
```

## prints {"mode":"copy"}: code

```
// A member read of a parameter every call passes one constant runs nothing
// but where that constant is `null`.
var key = 1;
(function (value) {
	return value[key];
})(3);
(function (value) {
	value.length;
	console.log(typeof value);
})("text");
try {
	(function (value) {
		value.missing;
	})(null);
} catch (error) {
	console.log(error.name);
}
// One `arguments` may set keeps its read.
(function (value) {
	arguments[0] = null;
	try {
		value.x;
	} catch (error) {
		console.log("threw");
	}
})(3);
console.log(key);

```
