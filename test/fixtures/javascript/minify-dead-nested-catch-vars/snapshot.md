## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] try[24,27] {[28,29] }[29,30] catch[31,36] ([37,38] name[38,39] )[39,40] {[41,42] try[51,54] {[55,56] throw[57,62] num[63,64] ;[64,65] }[66,67] catch[68,73] ([74,75] name[75,76] )[76,77] {[78,79] var[80,83] name[84,85] =[86,87] num[88,89] ;[89,90] }[91,92] name[101,102] =[103,104] num[105,106] ;[106,107] }[112,113] return[118,124] name[125,126] ;[126,127] }[128,129] try[130,133] {[134,135] }[135,136] catch[137,142] ([143,144] name[144,145] )[145,146] {[147,148] try[153,156] {[157,158] }[158,159] catch[160,165] ([166,167] name[167,168] )[168,169] {[170,171] var[172,175] name[176,177] =[178,179] string[180,187|181,186]="inner" ;[187,188] name[189,196] .[196,197] name[197,200] ([200,201] name[201,202] )[202,203] ;[203,204] }[205,206] }[207,208] name[209,216] .[216,217] name[217,220] ([220,221] name[221,227] ([227,228] )[228,229] ,[229,230] name[231,232] ==/!=/===/!==[233,236] name[237,246] )[246,247] ;[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: FunctionDeclaration[0,129]
    id: Identifier[9,15] name="nested"
    body: BlockStatement[18,129]
      body[0]: TryStatement[24,113]
        block: BlockStatement[28,30]
        handler: CatchClause[31,113]
          param: Identifier[38,39] name="a"
          body: BlockStatement[41,113]
            body[0]: TryStatement[51,92]
              block: BlockStatement[55,67]
                body: ThrowStatement[57,65]
                  argument: Literal[63,64] value=2 raw="2"
              handler: CatchClause[68,92]
                param: Identifier[75,76] name="a"
                body: BlockStatement[78,92]
                  body: VariableDeclaration[80,90] kind="var"
                    declarations: VariableDeclarator[84,89]
                      id: Identifier[84,85] name="a"
                      init: Literal[88,89] value=3 raw="3"
            body[1]: ExpressionStatement[101,107]
              expression: AssignmentExpression[101,106] operator="="
                left: Identifier[101,102] name="a"
                right: Literal[105,106] value=4 raw="4"
      body[1]: ReturnStatement[118,127]
        argument: Identifier[125,126] name="a"
  body[1]: TryStatement[130,208]
    block: BlockStatement[134,136]
    handler: CatchClause[137,208]
      param: Identifier[144,145] name="e"
      body: BlockStatement[147,208]
        body: TryStatement[153,206]
          block: BlockStatement[157,159]
          handler: CatchClause[160,206]
            param: Identifier[167,168] name="e"
            body: BlockStatement[170,206]
              body[0]: VariableDeclaration[172,188] kind="var"
                declarations: VariableDeclarator[176,187]
                  id: Identifier[176,177] name="e"
                  init: Literal[180,187] value="inner" raw="\"inner\""
              body[1]: ExpressionStatement[189,204]
                expression: CallExpression[189,203]
                  callee: MemberExpression[189,200]
                    object: Identifier[189,196] name="console"
                    property: Identifier[197,200] name="log"
                  arguments: Identifier[201,202] name="e"
  body[2]: ExpressionStatement[209,248]
    expression: CallExpression[209,247]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments[0]: CallExpression[221,229]
        callee: Identifier[221,227] name="nested"
      arguments[1]: BinaryExpression[231,246] operator="==="
        left: Identifier[231,232] name="e"
        right: Identifier[237,246] name="undefined"
```

## prints {"mode":"beautify"}: code

```
function nested() {
  try {} catch (a) {
    try {
      throw 2;
    } catch (a) {
      var a = 3;
    }
    a = 4;
  }
  return a;
}
try {} catch (e) {
  try {} catch (e) {
    var e = "inner";
    console.log(e);
  }
}
console.log(nested(), e === undefined);
```

## prints {"mode":"minify"}: code

```
function nested(){try{}catch(a){try{throw 2}catch(a){var a=3}a=4}return a}try{}catch(e){try{}catch(e){var e="inner";console.log(e)}}console.log(nested(),e===undefined);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false}: code

```
function nested(){var a;return a}var e;console.log(nested(),e===void 0);
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":true}: code

```
function nested(){var t;return t}var e;console.log(nested(),e===void 0);
```

## prints {"mode":"copy"}: code

```
function nested() {
    try {} catch (a) {
        try { throw 2; } catch (a) { var a = 3; }
        a = 4;
    }
    return a;
}
try {} catch (e) {
    try {} catch (e) { var e = "inner"; console.log(e); }
}
console.log(nested(), e === undefined);

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function nested(){var a;return a}var e;console.log(nested(),e===void 0);
```
