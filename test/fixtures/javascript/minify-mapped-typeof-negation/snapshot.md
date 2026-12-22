## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] !/~[12,13] ([13,14] ([14,15] !/~[15,16] ([16,17] true[17,21] ==/!=/===/!==[22,24] num[25,26] )[26,27] )[27,28] ==/!=/===/!==[29,31] ([32,33] typeof[33,39] name[40,46] ==/!=/===/!==[47,49] string[50,61|51,60]="undefined" )[61,62] )[62,63] )[63,64] ;[64,65] name[66,73] .[73,74] name[74,77] ([77,78] !/~[78,79] ([79,80] ([80,81] !/~[81,82] ([82,83] true[83,87] ==/!=/===/!==[88,90] num[91,92] )[92,93] )[93,94] ==/!=/===/!==[95,97] ([98,99] typeof[99,105] name[106,112] ==/!=/===/!==[113,116] string[117,128|118,127]="undefined" )[128,129] )[129,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] !/~[145,146] ([146,147] typeof[147,153] name[154,160] ==/!=/===/!==[161,163] string[164,175|165,174]="undefined" )[175,176] )[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: CallExpression[0,64]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,63] prefix operator="!"
        argument: BinaryExpression[14,62] operator="!="
          left: UnaryExpression[15,27] prefix operator="!"
            argument: BinaryExpression[17,26] operator="=="
              left: Literal[17,21] value=true raw="true"
              right: Literal[25,26] value=5 raw="5"
          right: BinaryExpression[33,61] operator="!="
            left: UnaryExpression[33,46] prefix operator="typeof"
              argument: Identifier[40,46] name="absent"
            right: Literal[50,61] value="undefined" raw="\"undefined\""
  body[1]: ExpressionStatement[66,132]
    expression: CallExpression[66,131]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: UnaryExpression[78,130] prefix operator="!"
        argument: BinaryExpression[80,129] operator="!="
          left: UnaryExpression[81,93] prefix operator="!"
            argument: BinaryExpression[83,92] operator="=="
              left: Literal[83,87] value=true raw="true"
              right: Literal[91,92] value=5 raw="5"
          right: BinaryExpression[99,128] operator="!=="
            left: UnaryExpression[99,112] prefix operator="typeof"
              argument: Identifier[106,112] name="absent"
            right: Literal[117,128] value="undefined" raw="\"undefined\""
  body[2]: ExpressionStatement[133,178]
    expression: CallExpression[133,177]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: UnaryExpression[145,176] prefix operator="!"
        argument: BinaryExpression[147,175] operator="!="
          left: UnaryExpression[147,160] prefix operator="typeof"
            argument: Identifier[154,160] name="absent"
          right: Literal[164,175] value="undefined" raw="\"undefined\""
```

## prints {"mode":"beautify"}: code

```
console.log(!(!(true == 5) != (typeof absent != "undefined")));
console.log(!(!(true == 5) != (typeof absent !== "undefined")));
console.log(!(typeof absent != "undefined"));
```

## prints {"mode":"minify"}: code

```
console.log(!(!(true==5)!=(typeof absent!="undefined")));console.log(!(!(true==5)!=(typeof absent!=="undefined")));console.log(!(typeof absent!="undefined"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(!((typeof absent>"u"))),console.log(!((typeof absent>"u"))),console.log(typeof absent>"u");
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
console.log(!((typeof absent>"u"))),console.log(!((typeof absent>"u"))),console.log(typeof absent>"u");
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"semicolons":false}}: code

```
console.log(!((typeof absent>"u"))),console.log(!((typeof absent>"u"))),console.log(typeof absent>"u")

```

## prints {"mode":"copy"}: code

```
console.log(!((!(true == 5)) != (typeof absent != "undefined")));
console.log(!((!(true == 5)) != (typeof absent !== "undefined")));
console.log(!(typeof absent != "undefined"));

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
console.log(!((typeof absent>"u"))),console.log(!((typeof absent>"u"))),console.log(typeof absent>"u");
```
