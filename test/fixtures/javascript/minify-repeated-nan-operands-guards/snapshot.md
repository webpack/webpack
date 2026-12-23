## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] name[9,16] .[16,17] name[17,20] ([20,21] name[21,30] ,[30,31] name[32,40] ,[40,41] name[42,50] *[51,52] name[53,62] )[62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] num[77,78] ,[78,79] num[80,81] ,[81,82] name[83,91] *[92,93] name[94,103] )[103,104] ;[104,105] function[106,114] name[115,119] ([119,120] name[120,123] )[123,124] {[125,126] name[128,135] .[135,136] name[136,139] ([139,140] name[140,143] ,[143,144] name[145,154] ,[154,155] name[156,164] ,[164,165] name[166,174] *[175,176] name[177,186] )[186,187] ;[187,188] name[190,197] .[197,198] name[198,201] ([201,202] name[202,211] ,[211,212] name[213,221] ,[221,222] name[223,227] .[227,228] name[228,231] ([231,232] num[232,233] ,[233,234] name[235,243] *[244,245] name[246,255] )[255,256] )[256,257] ;[257,258] }[259,260] name[261,265] ([265,266] num[266,267] )[267,268] ;[268,269] name[270,277] .[277,278] name[278,281] ([281,282] name[282,291] ,[291,292] name[293,301] ,[301,302] name[303,311] *[312,313] name[314,323] )[323,324] ;[324,325] end=326
```

## parses: tree

```
Program[0,326] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="NaN"
  body[1]: ExpressionStatement[9,64]
    expression: CallExpression[9,63]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments[0]: Identifier[21,30] name="undefined"
      arguments[1]: Identifier[32,40] name="Infinity"
      arguments[2]: BinaryExpression[42,62] operator="*"
        left: Identifier[42,50] name="Infinity"
        right: Identifier[53,62] name="undefined"
  body[2]: ExpressionStatement[65,105]
    expression: CallExpression[65,104]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments[0]: Literal[77,78] value=2 raw="2"
      arguments[1]: Literal[80,81] value=3 raw="3"
      arguments[2]: BinaryExpression[83,103] operator="*"
        left: Identifier[83,91] name="Infinity"
        right: Identifier[94,103] name="undefined"
  body[3]: FunctionDeclaration[106,260]
    id: Identifier[115,119] name="show"
    params: Identifier[120,123] name="NaN"
    body: BlockStatement[125,260]
      body[0]: ExpressionStatement[128,188]
        expression: CallExpression[128,187]
          callee: MemberExpression[128,139]
            object: Identifier[128,135] name="console"
            property: Identifier[136,139] name="log"
          arguments[0]: Identifier[140,143] name="NaN"
          arguments[1]: Identifier[145,154] name="undefined"
          arguments[2]: Identifier[156,164] name="Infinity"
          arguments[3]: BinaryExpression[166,186] operator="*"
            left: Identifier[166,174] name="Infinity"
            right: Identifier[177,186] name="undefined"
      body[1]: ExpressionStatement[190,258]
        expression: CallExpression[190,257]
          callee: MemberExpression[190,201]
            object: Identifier[190,197] name="console"
            property: Identifier[198,201] name="log"
          arguments[0]: Identifier[202,211] name="undefined"
          arguments[1]: Identifier[213,221] name="Infinity"
          arguments[2]: CallExpression[223,256]
            callee: MemberExpression[223,231]
              object: Identifier[223,227] name="Math"
              property: Identifier[228,231] name="max"
            arguments[0]: Literal[232,233] value=1 raw="1"
            arguments[1]: BinaryExpression[235,255] operator="*"
              left: Identifier[235,243] name="Infinity"
              right: Identifier[246,255] name="undefined"
  body[4]: ExpressionStatement[261,269]
    expression: CallExpression[261,268]
      callee: Identifier[261,265] name="show"
      arguments: Literal[266,267] value=7 raw="7"
  body[5]: ExpressionStatement[270,325]
    expression: CallExpression[270,324]
      callee: MemberExpression[270,281]
        object: Identifier[270,277] name="console"
        property: Identifier[278,281] name="log"
      arguments[0]: Identifier[282,291] name="undefined"
      arguments[1]: Identifier[293,301] name="Infinity"
      arguments[2]: BinaryExpression[303,323] operator="*"
        left: Identifier[303,311] name="Infinity"
        right: Identifier[314,323] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var NaN;
console.log(undefined, Infinity, Infinity * undefined);
console.log(2, 3, Infinity * undefined);
function show(NaN) {
  console.log(NaN, undefined, Infinity, Infinity * undefined);
  console.log(undefined, Infinity, Math.max(1, Infinity * undefined));
}
show(7);
console.log(undefined, Infinity, Infinity * undefined);
```

## prints {"mode":"minify"}: code

```
var NaN;console.log(undefined,Infinity,Infinity*undefined);console.log(2,3,Infinity*undefined);function show(NaN){console.log(NaN,undefined,Infinity,Infinity*undefined);console.log(undefined,Infinity,Math.max(1,Infinity*undefined))}show(7);console.log(undefined,Infinity,Infinity*undefined);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var NaN;console.log(void 0,1/0,1/0*void 0),console.log(2,3,0/0);function show(n){console.log(n,void 0,1/0,1/0*void 0),console.log(void 0,1/0,Math.max(1,0/0))}show(7),console.log(void 0,1/0,1/0*void 0);
```

## prints {"mode":"copy"}: code

```
var NaN;
console.log(undefined, Infinity, Infinity * undefined);
console.log(2, 3, Infinity * undefined);
function show(NaN) {
 console.log(NaN, undefined, Infinity, Infinity * undefined);
 console.log(undefined, Infinity, Math.max(1, Infinity * undefined));
}
show(7);
console.log(undefined, Infinity, Infinity * undefined);

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
var NaN;console.log(void 0,1/0,1/0*void 0),console.log(2,3,0/0);function show(NaN){console.log(NaN,void 0,1/0,1/0*void 0),console.log(void 0,1/0,Math.max(1,0/0))}show(7),console.log(void 0,1/0,1/0*void 0);
```
