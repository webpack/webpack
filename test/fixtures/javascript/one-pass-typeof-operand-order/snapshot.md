## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] [[35,36] string[36,44|37,43]="number" ==/!=/===/!==[45,48] typeof[49,55] name[56,61] ,[61,62] typeof[63,69] name[70,75] ==/!=/===/!==[76,78] string[79,89|80,88]="function" ][89,90] ;[90,91] }[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,114] ([114,115] num[115,116] )[116,117] .[117,118] name[118,122] ([122,123] string[123,126|124,125]="," )[126,127] )[127,128] ;[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,150] ([150,151] function[151,159] ([160,161] )[161,162] {[163,164] }[164,165] )[165,166] .[166,167] name[167,171] ([171,172] string[172,175|173,174]="," )[175,176] )[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: FunctionDeclaration[0,93]
    id: Identifier[9,17] name="describe"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,93]
      body: ReturnStatement[28,91]
        argument: ArrayExpression[35,90]
          elements[0]: BinaryExpression[36,61] operator="==="
            left: Literal[36,44] value="number" raw="\"number\""
            right: UnaryExpression[49,61] prefix operator="typeof"
              argument: Identifier[56,61] name="value"
          elements[1]: BinaryExpression[63,89] operator="=="
            left: UnaryExpression[63,75] prefix operator="typeof"
              argument: Identifier[70,75] name="value"
            right: Literal[79,89] value="function" raw="\"function\""
  body[1]: ExpressionStatement[94,129]
    expression: CallExpression[94,128]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: CallExpression[106,127]
        callee: MemberExpression[106,122]
          object: CallExpression[106,117]
            callee: Identifier[106,114] name="describe"
            arguments: Literal[115,116] value=4 raw="4"
          property: Identifier[118,122] name="join"
        arguments: Literal[123,126] value="," raw="\",\""
  body[2]: ExpressionStatement[130,178]
    expression: CallExpression[130,177]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: CallExpression[142,176]
        callee: MemberExpression[142,171]
          object: CallExpression[142,166]
            callee: Identifier[142,150] name="describe"
            arguments: FunctionExpression[151,165]
              body: BlockStatement[163,165]
          property: Identifier[167,171] name="join"
        arguments: Literal[172,175] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
function describe(value) {
  return ["number" === typeof value, typeof value == "function"];
}
console.log(describe(4).join(","));
console.log(describe(function () {}).join(","));
```

## prints {"mode":"minify"}: code

```
function describe(value){return["number"===typeof value,typeof value=="function"]}console.log(describe(4).join(","));console.log(describe(function(){}).join(","));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function describe(value){return[`number`==typeof value,`function`==typeof value]}console.log(describe(4).join(`,`)),console.log(describe(function(){}).join(`,`));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function describe(o){return[`number`==typeof o,`function`==typeof o]}console.log(describe(4).join(`,`)),console.log(describe(function(){}).join(`,`));
```

## prints {"mode":"copy"}: code

```
function describe(value) {
	return ["number" === typeof value, typeof value == "function"];
}
console.log(describe(4).join(","));
console.log(describe(function () {}).join(","));

```
