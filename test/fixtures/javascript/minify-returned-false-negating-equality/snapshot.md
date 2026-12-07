## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,24] ,[24,25] name[26,34] ,[34,35] name[36,40] ,[40,41] name[42,47] )[47,48] {[49,50] if[52,54] ([55,56] name[56,60] .[60,61] name[61,67] ==/!=/===/!==[68,71] name[72,80] .[80,81] name[81,87] )[87,88] {[89,90] return[93,99] false[100,105] ;[105,106] }[108,109] return[111,117] name[118,123] ([123,124] name[124,130] ,[130,131] name[132,140] ,[140,141] name[142,146] )[146,147] ;[147,148] }[149,150] function[151,159] name[160,169] ([169,170] name[170,176] ,[176,177] name[178,186] ,[186,187] name[188,192] ,[192,193] name[194,199] )[199,200] {[201,202] if[204,206] ([207,208] name[208,212] .[212,213] name[213,219] ==/!=/===/!==[220,222] name[223,231] .[231,232] name[232,238] )[238,239] return[240,246] false[247,252] ;[252,253] return[255,261] name[262,267] ([267,268] name[268,274] ,[274,275] name[276,284] ,[284,285] name[286,290] )[290,291] ||[292,294] name[295,303] ;[303,304] }[305,306] name[307,313] .[313,314] name[314,321] =[322,323] {[324,325] name[326,334] ,[334,335] name[336,345] }[346,347] ;[347,348] end=349
```

## parses: tree

```
Program[0,349] sourceType="module"
  body[0]: FunctionDeclaration[0,150]
    id: Identifier[9,17] name="sameKeys"
    params[0]: Identifier[18,24] name="actual"
    params[1]: Identifier[26,34] name="expected"
    params[2]: Identifier[36,40] name="keys"
    params[3]: Identifier[42,47] name="check"
    body: BlockStatement[49,150]
      body[0]: IfStatement[52,109]
        test: BinaryExpression[56,87] operator="!=="
          left: MemberExpression[56,67]
            object: Identifier[56,60] name="keys"
            property: Identifier[61,67] name="length"
          right: MemberExpression[72,87]
            object: Identifier[72,80] name="expected"
            property: Identifier[81,87] name="length"
        consequent: BlockStatement[89,109]
          body: ReturnStatement[93,106]
            argument: Literal[100,105] value=false raw="false"
      body[1]: ReturnStatement[111,148]
        argument: CallExpression[118,147]
          callee: Identifier[118,123] name="check"
          arguments[0]: Identifier[124,130] name="actual"
          arguments[1]: Identifier[132,140] name="expected"
          arguments[2]: Identifier[142,146] name="keys"
  body[1]: FunctionDeclaration[151,306]
    id: Identifier[160,169] name="looseKeys"
    params[0]: Identifier[170,176] name="actual"
    params[1]: Identifier[178,186] name="expected"
    params[2]: Identifier[188,192] name="keys"
    params[3]: Identifier[194,199] name="check"
    body: BlockStatement[201,306]
      body[0]: IfStatement[204,253]
        test: BinaryExpression[208,238] operator="=="
          left: MemberExpression[208,219]
            object: Identifier[208,212] name="keys"
            property: Identifier[213,219] name="length"
          right: MemberExpression[223,238]
            object: Identifier[223,231] name="expected"
            property: Identifier[232,238] name="length"
        consequent: ReturnStatement[240,253]
          argument: Literal[247,252] value=false raw="false"
      body[1]: ReturnStatement[255,304]
        argument: LogicalExpression[262,303] operator="||"
          left: CallExpression[262,291]
            callee: Identifier[262,267] name="check"
            arguments[0]: Identifier[268,274] name="actual"
            arguments[1]: Identifier[276,284] name="expected"
            arguments[2]: Identifier[286,290] name="keys"
          right: Identifier[295,303] name="expected"
  body[2]: ExpressionStatement[307,348]
    expression: AssignmentExpression[307,347] operator="="
      left: MemberExpression[307,321]
        object: Identifier[307,313] name="module"
        property: Identifier[314,321] name="exports"
      right: ObjectExpression[324,347]
        properties[0]: Property[326,334] shorthand kind="init"
          key: Identifier[326,334] name="sameKeys"
          value: Identifier[326,334] name="sameKeys"
        properties[1]: Property[336,345] shorthand kind="init"
          key: Identifier[336,345] name="looseKeys"
          value: Identifier[336,345] name="looseKeys"
```

## prints {"mode":"minify"}: code

```
function sameKeys(actual,expected,keys,check){if(keys.length!==expected.length){return false}return check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){if(keys.length==expected.length)return false;return check(actual,expected,keys)||expected}module.exports={sameKeys:sameKeys,looseKeys:looseKeys};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sameKeys(actual,expected,keys,check){return keys.length===expected.length&&check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){return keys.length==expected.length?!1:check(actual,expected,keys)||expected}module.exports={sameKeys:sameKeys,looseKeys:looseKeys};
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function sameKeys(actual,expected,keys,check){return keys.length===expected.length&&check(actual,expected,keys)}function looseKeys(actual,expected,keys,check){return keys.length==expected.length?!1:check(actual,expected,keys)||expected}module.exports={sameKeys,looseKeys};
```
