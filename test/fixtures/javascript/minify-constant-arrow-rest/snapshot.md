## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] ([11,12] )[12,13] =>[14,16] num[17,18] ;[18,19] var[20,23] name[24,30] =[31,32] ([33,34] function[34,42] ([43,44] ...[44,47] name[47,53] )[53,54] {[55,56] return[58,64] function[65,73] ([74,75] )[75,76] {[77,78] return[81,87] [[88,89] name[89,95] ,[95,96] name[97,101] ([101,102] )[102,103] ][103,104] [[104,105] num[105,106] ][106,107] .[107,108] name[108,112] ([112,113] num[113,114] )[114,115] ;[115,116] }[118,119] ;[119,120] }[121,122] )[122,123] ([123,124] num[124,125] )[125,126] ;[126,127] name[128,135] .[135,136] name[136,139] ([139,140] name[140,146] ([146,147] )[147,148] ,[148,149] name[150,156] ([156,157] )[157,158] )[158,159] ;[159,160] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,8] name="zero"
      init: ArrowFunctionExpression[11,18] expression
        body: Literal[17,18] value=0 raw="0"
  body[1]: VariableDeclaration[20,127] kind="var"
    declarations: VariableDeclarator[24,126]
      id: Identifier[24,30] name="append"
      init: CallExpression[33,126]
        callee: FunctionExpression[34,122]
          params: RestElement[44,53]
            argument: Identifier[47,53] name="values"
          body: BlockStatement[55,122]
            body: ReturnStatement[58,120]
              argument: FunctionExpression[65,119]
                body: BlockStatement[77,119]
                  body: ReturnStatement[81,116]
                    argument: CallExpression[88,115]
                      callee: MemberExpression[88,112]
                        object: MemberExpression[88,107] computed
                          object: ArrayExpression[88,104]
                            elements[0]: Identifier[89,95] name="values"
                            elements[1]: CallExpression[97,103]
                              callee: Identifier[97,101] name="zero"
                          property: Literal[105,106] value=0 raw="0"
                        property: Identifier[108,112] name="push"
                      arguments: Literal[113,114] value=0 raw="0"
        arguments: Literal[124,125] value=1 raw="1"
  body[2]: ExpressionStatement[128,160]
    expression: CallExpression[128,159]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments[0]: CallExpression[140,148]
        callee: Identifier[140,146] name="append"
      arguments[1]: CallExpression[150,158]
        callee: Identifier[150,156] name="append"
```

## prints {"mode":"beautify"}: code

```
var zero = () => 0;
var append =
  function (...values) {
    return function () {
      return [values, zero()][0].push(0);
    };
  }(1);
console.log(append(), append());
```

## prints {"mode":"minify"}: code

```
var zero=()=>0;var append=function(...values){return function(){return[values,zero()][0].push(0)}}(1);console.log(append(),append());
```

## prints {"mode":"minify","compress":{"toplevel":true},"module":false,"mangle":false}: code

```
var append=function(...values){return function(){return values.push(0)}}(1);console.log(append(),append());
```

## prints {"mode":"copy"}: code

```
var zero = () => 0;
var append = (function (...values) {
	return function () {
		return [values, zero()][0].push(0);
	};
})(1);
console.log(append(), append());

```
