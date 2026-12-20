## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ==/!=/===/!==[41,43] null[44,48] ;[48,49] }[50,51] function[52,60] name[61,66] ([66,67] name[67,72] )[72,73] {[74,75] return[77,83] name[84,89] ==/!=/===/!==[90,92] null[93,97] ||[98,100] name[101,109] ([109,110] name[110,115] )[115,116] ?[117,118] true[119,123] :[124,125] false[126,131] ;[131,132] }[133,134] name[135,142] .[142,143] name[143,146] ([146,147] name[147,152] ([152,153] null[153,157] )[157,158] ,[158,159] name[160,165] ([165,166] num[166,167] )[167,168] ,[168,169] name[170,175] ([175,176] string[176,178|177,177]="" )[178,179] ,[179,180] name[181,186] ([186,187] {[187,188] }[188,189] )[189,190] )[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,17] name="isSymbol"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,51]
      body: ReturnStatement[28,49]
        argument: BinaryExpression[35,48] operator="!="
          left: Identifier[35,40] name="value"
          right: Literal[44,48] raw="null"
  body[1]: FunctionDeclaration[52,134]
    id: Identifier[61,66] name="isKey"
    params: Identifier[67,72] name="value"
    body: BlockStatement[74,134]
      body: ReturnStatement[77,132]
        argument: ConditionalExpression[84,131]
          test: LogicalExpression[84,116] operator="||"
            left: BinaryExpression[84,97] operator="=="
              left: Identifier[84,89] name="value"
              right: Literal[93,97] raw="null"
            right: CallExpression[101,116]
              callee: Identifier[101,109] name="isSymbol"
              arguments: Identifier[110,115] name="value"
          consequent: Literal[119,123] value=true raw="true"
          alternate: Literal[126,131] value=false raw="false"
  body[2]: ExpressionStatement[135,192]
    expression: CallExpression[135,191]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments[0]: CallExpression[147,158]
        callee: Identifier[147,152] name="isKey"
        arguments: Literal[153,157] raw="null"
      arguments[1]: CallExpression[160,168]
        callee: Identifier[160,165] name="isKey"
        arguments: Literal[166,167] value=0 raw="0"
      arguments[2]: CallExpression[170,179]
        callee: Identifier[170,175] name="isKey"
        arguments: Literal[176,178] raw="\"\""
      arguments[3]: CallExpression[181,190]
        callee: Identifier[181,186] name="isKey"
        arguments: ObjectExpression[187,189]
```

## prints {"mode":"beautify"}: code

```
function isSymbol(value) {
  return value != null;
}
function isKey(value) {
  return value == null || isSymbol(value) ? true : false;
}
console.log(isKey(null), isKey(0), isKey(""), isKey({}));
```

## prints {"mode":"minify"}: code

```
function isSymbol(value){return value!=null}function isKey(value){return value==null||isSymbol(value)?true:false}console.log(isKey(null),isKey(0),isKey(""),isKey({}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function isKey(value){return value==null||value!=null}console.log(isKey(null),isKey(0),isKey(""),isKey({}));
```

## prints {"mode":"copy"}: code

```
function isSymbol(value) {
	return value != null;
}
function isKey(value) {
	return value == null || isSymbol(value) ? true : false;
}
console.log(isKey(null), isKey(0), isKey(""), isKey({}));

```
