## tokenizes: tokens

```
name[0,7] .[7,8] name[8,25] =[26,27] function[28,36] ([37,38] name[38,43] )[43,44] {[45,46] try[48,51] {[52,53] name[56,63] .[63,64] name[64,67] ([67,68] typeof[68,74] name[75,80] ,[80,81] delete[82,88] name[89,94] )[94,95] ;[95,96] }[98,99] catch[100,105] ([106,107] name[107,112] )[112,113] {[114,115] name[118,125] .[125,126] name[126,129] ([129,130] name[130,135] .[135,136] name[136,140] )[140,141] ;[141,142] }[144,145] name[147,150] name[151,156] =[157,158] name[159,164] ;[164,165] return[167,173] name[174,179] ;[179,180] }[181,182] ;[182,183] name[184,191] .[191,192] name[192,195] ([195,196] name[196,203] .[203,204] name[204,221] ([221,222] num[222,223] )[223,224] )[224,225] ;[225,226] delete[227,233] name[234,241] .[241,242] name[242,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="script"
  body[0]: ExpressionStatement[0,183]
    expression: AssignmentExpression[0,182] operator="="
      left: MemberExpression[0,25]
        object: Identifier[0,7] name="console"
        property: Identifier[8,25] name="checkLexicalAlias"
      right: FunctionExpression[28,182]
        params: Identifier[38,43] name="value"
        body: BlockStatement[45,182]
          body[0]: TryStatement[48,145]
            block: BlockStatement[52,99]
              body: ExpressionStatement[56,96]
                expression: CallExpression[56,95]
                  callee: MemberExpression[56,67]
                    object: Identifier[56,63] name="console"
                    property: Identifier[64,67] name="log"
                  arguments[0]: UnaryExpression[68,80] prefix operator="typeof"
                    argument: Identifier[75,80] name="alias"
                  arguments[1]: UnaryExpression[82,94] prefix operator="delete"
                    argument: Identifier[89,94] name="alias"
            handler: CatchClause[100,145]
              param: Identifier[107,112] name="error"
              body: BlockStatement[114,145]
                body: ExpressionStatement[118,142]
                  expression: CallExpression[118,141]
                    callee: MemberExpression[118,129]
                      object: Identifier[118,125] name="console"
                      property: Identifier[126,129] name="log"
                    arguments: MemberExpression[130,140]
                      object: Identifier[130,135] name="error"
                      property: Identifier[136,140] name="name"
          body[1]: VariableDeclaration[147,165] kind="let"
            declarations: VariableDeclarator[151,164]
              id: Identifier[151,156] name="alias"
              init: Identifier[159,164] name="value"
          body[2]: ReturnStatement[167,180]
            argument: Identifier[174,179] name="alias"
  body[1]: ExpressionStatement[184,226]
    expression: CallExpression[184,225]
      callee: MemberExpression[184,195]
        object: Identifier[184,191] name="console"
        property: Identifier[192,195] name="log"
      arguments: CallExpression[196,224]
        callee: MemberExpression[196,221]
          object: Identifier[196,203] name="console"
          property: Identifier[204,221] name="checkLexicalAlias"
        arguments: Literal[222,223] value=7 raw="7"
  body[2]: ExpressionStatement[227,260]
    expression: UnaryExpression[227,259] prefix operator="delete"
      argument: MemberExpression[234,259]
        object: Identifier[234,241] name="console"
        property: Identifier[242,259] name="checkLexicalAlias"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (3:28)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.checkLexicalAlias=function(value){try{console.log(typeof alias,!1)}catch(error){console.log(error.name)}let alias=value;return alias},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
console.checkLexicalAlias=function(e){try{console.log(typeof l,!1)}catch(e){console.log(e.name)}let l=e;return l},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.checkLexicalAlias=function(value){try{console.log(typeof alias,!1)}catch(error){console.log(error.name)}let alias=value;return alias},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.checkLexicalAlias=function(e){try{console.log(typeof l,!1)}catch(e){console.log(e.name)}let l=e;return l},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.checkLexicalAlias=function(value){try{console.log(typeof alias,!1)}catch(error){console.log(error.name)}let alias=value;return alias},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.checkLexicalAlias=function(e){try{console.log(typeof l,!1)}catch(e){console.log(e.name)}let l=e;return l},console.log(console.checkLexicalAlias(7)),delete console.checkLexicalAlias;
```
