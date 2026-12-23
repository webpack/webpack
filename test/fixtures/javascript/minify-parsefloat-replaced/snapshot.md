## tokenizes: tokens

```
var[0,3] name[4,19] =[20,21] name[22,32] ;[32,33] name[34,44] =[45,46] function[47,55] ([56,57] name[57,62] )[62,63] {[64,65] name[67,74] .[74,75] name[75,78] ([78,79] string[79,89|80,88]="override" ,[89,90] name[91,96] )[96,97] ;[97,98] return[100,106] num[107,109] ;[109,110] }[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] name[126,136] ([136,137] string[137,165|138,164]="3.333333333333333333333333" )[165,166] )[166,167] ;[167,168] name[169,179] =[180,181] name[182,197] ;[197,198] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="var"
    declarations: VariableDeclarator[4,32]
      id: Identifier[4,19] name="savedParseFloat"
      init: Identifier[22,32] name="parseFloat"
  body[1]: ExpressionStatement[34,113]
    expression: AssignmentExpression[34,112] operator="="
      left: Identifier[34,44] name="parseFloat"
      right: FunctionExpression[47,112]
        params: Identifier[57,62] name="value"
        body: BlockStatement[64,112]
          body[0]: ExpressionStatement[67,98]
            expression: CallExpression[67,97]
              callee: MemberExpression[67,78]
                object: Identifier[67,74] name="console"
                property: Identifier[75,78] name="log"
              arguments[0]: Literal[79,89] value="override" raw="\"override\""
              arguments[1]: Identifier[91,96] name="value"
          body[1]: ReturnStatement[100,110]
            argument: Literal[107,109] value=41 raw="41"
  body[2]: ExpressionStatement[114,168]
    expression: CallExpression[114,167]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments: CallExpression[126,166]
        callee: Identifier[126,136] name="parseFloat"
        arguments: Literal[137,165] value="3.333333333333333333333333" raw="\"3.333333333333333333333333\""
  body[3]: ExpressionStatement[169,198]
    expression: AssignmentExpression[169,197] operator="="
      left: Identifier[169,179] name="parseFloat"
      right: Identifier[182,197] name="savedParseFloat"
```

## prints {"mode":"beautify"}: code

```
var savedParseFloat = parseFloat;
parseFloat = function (value) {
  console.log("override", value);
  return 41;
};
console.log(parseFloat("3.333333333333333333333333"));
parseFloat = savedParseFloat;
```

## prints {"mode":"minify"}: code

```
var savedParseFloat=parseFloat;parseFloat=function(value){console.log("override",value);return 41};console.log(parseFloat("3.333333333333333333333333"));parseFloat=savedParseFloat;
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
var savedParseFloat=parseFloat;parseFloat=function(a){return console.log(`override`,a),41},console.log(parseFloat(`3.333333333333333333333333`)),parseFloat=savedParseFloat;
```

## prints {"mode":"copy"}: code

```
var savedParseFloat = parseFloat;
parseFloat = function (value) {
 console.log("override", value);
 return 41;
};
console.log(parseFloat("3.333333333333333333333333"));
parseFloat = savedParseFloat;

```
