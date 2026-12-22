## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] name[9,16] .[16,17] name[17,20] ([20,21] null[21,25] ,[25,26] name[27,36] ,[36,37] name[38,46] ,[46,47] name[48,51] ,[51,52] name[53,61] *[62,63] name[64,73] ,[73,74] name[75,83] .[83,84] name[84,92] ([92,93] )[93,94] ,[94,95] name[96,99] .[99,100] name[100,108] ([108,109] )[109,110] ,[110,111] ([112,113] name[113,121] *[122,123] name[124,133] )[133,134] .[134,135] name[135,143] ([143,144] )[144,145] )[145,146] ;[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="NaN"
  body[1]: ExpressionStatement[9,147]
    expression: CallExpression[9,146]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments[0]: Literal[21,25] raw="null"
      arguments[1]: Identifier[27,36] name="undefined"
      arguments[2]: Identifier[38,46] name="Infinity"
      arguments[3]: Identifier[48,51] name="NaN"
      arguments[4]: BinaryExpression[53,73] operator="*"
        left: Identifier[53,61] name="Infinity"
        right: Identifier[64,73] name="undefined"
      arguments[5]: CallExpression[75,94]
        callee: MemberExpression[75,92]
          object: Identifier[75,83] name="Infinity"
          property: Identifier[84,92] name="toString"
      arguments[6]: CallExpression[96,110]
        callee: MemberExpression[96,108]
          object: Identifier[96,99] name="NaN"
          property: Identifier[100,108] name="toString"
      arguments[7]: CallExpression[112,145]
        callee: MemberExpression[112,143]
          object: BinaryExpression[113,133] operator="*"
            left: Identifier[113,121] name="Infinity"
            right: Identifier[124,133] name="undefined"
          property: Identifier[135,143] name="toString"
```

## prints {"mode":"beautify"}: code

```
var NaN;
console.log(
  null,
  undefined,
  Infinity,
  NaN,
  Infinity * undefined,
  Infinity.toString(),
  NaN.toString(),
  (Infinity * undefined).toString()
);
```

## prints {"mode":"minify"}: code

```
var NaN;console.log(null,undefined,Infinity,NaN,Infinity*undefined,Infinity.toString(),NaN.toString(),(Infinity*undefined).toString());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var NaN;console.log(null,void 0,1/0,NaN,1/0*void 0,"Infinity",NaN.toString(),"NaN");
```

## prints {"mode":"copy"}: code

```
var NaN;
console.log(null, undefined, Infinity, NaN, Infinity * undefined, Infinity.toString(), NaN.toString(), (Infinity * undefined).toString());

```
