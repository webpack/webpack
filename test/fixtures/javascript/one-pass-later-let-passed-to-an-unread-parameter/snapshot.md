## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[15,16] name[16,23] .[23,24] name[24,27] ([27,28] string[28,34|29,33]="sink" )[34,35] }[35,36] try[37,40] {[40,41] ([41,42] function[42,50] ([50,51] )[51,52] {[52,53] ([54,55] name[55,60] =>[60,62] name[62,66] ([66,67] name[67,72] )[72,73] )[73,74] ([74,75] name[75,80] )[80,81] ;[81,82] const[83,88] name[89,94] =[94,95] num[95,96] ;[96,97] }[98,99] )[99,100] ([100,101] )[101,102] }[102,103] catch[103,108] ([108,109] name[109,110] )[110,111] {[111,112] name[112,119] .[119,120] name[120,123] ([123,124] name[124,125] .[125,126] name[126,130] )[130,131] }[131,132] try[133,136] {[136,137] ([137,138] function[138,146] ([146,147] )[147,148] {[148,149] ([150,151] function[151,159] ([159,160] name[160,165] )[165,166] {[166,167] return[167,173] name[174,178] ([178,179] name[179,184] )[184,185] }[185,186] )[186,187] ([187,188] name[188,193] )[193,194] ;[194,195] name[196,199] name[200,205] =[205,206] num[206,207] ;[207,208] }[209,210] )[210,211] ([211,212] )[212,213] }[213,214] catch[214,219] ([219,220] name[220,221] )[221,222] {[222,223] name[223,230] .[230,231] name[231,234] ([234,235] name[235,236] .[236,237] name[237,241] )[241,242] }[242,243] end=244
```

## parses: tree

```
Program[0,244] sourceType="module"
  body[0]: FunctionDeclaration[0,36]
    id: Identifier[9,13] name="sink"
    body: BlockStatement[15,36]
      body: ExpressionStatement[16,35]
        expression: CallExpression[16,35]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,34] value="sink" raw="\"sink\""
  body[1]: TryStatement[37,132]
    block: BlockStatement[40,103]
      body: ExpressionStatement[41,102]
        expression: CallExpression[41,102]
          callee: FunctionExpression[42,99]
            body: BlockStatement[52,99]
              body[0]: ExpressionStatement[54,82]
                expression: CallExpression[54,81]
                  callee: ArrowFunctionExpression[55,73] expression
                    params: Identifier[55,60] name="input"
                    body: CallExpression[62,73]
                      callee: Identifier[62,66] name="sink"
                      arguments: Identifier[67,72] name="input"
                  arguments: Identifier[75,80] name="later"
              body[1]: VariableDeclaration[83,97] kind="const"
                declarations: VariableDeclarator[89,96]
                  id: Identifier[89,94] name="later"
                  init: Literal[95,96] value=1 raw="1"
    handler: CatchClause[103,132]
      param: Identifier[109,110] name="e"
      body: BlockStatement[111,132]
        body: ExpressionStatement[112,131]
          expression: CallExpression[112,131]
            callee: MemberExpression[112,123]
              object: Identifier[112,119] name="console"
              property: Identifier[120,123] name="log"
            arguments: MemberExpression[124,130]
              object: Identifier[124,125] name="e"
              property: Identifier[126,130] name="name"
  body[2]: TryStatement[133,243]
    block: BlockStatement[136,214]
      body: ExpressionStatement[137,213]
        expression: CallExpression[137,213]
          callee: FunctionExpression[138,210]
            body: BlockStatement[148,210]
              body[0]: ExpressionStatement[150,195]
                expression: CallExpression[150,194]
                  callee: FunctionExpression[151,186]
                    params: Identifier[160,165] name="input"
                    body: BlockStatement[166,186]
                      body: ReturnStatement[167,185]
                        argument: CallExpression[174,185]
                          callee: Identifier[174,178] name="sink"
                          arguments: Identifier[179,184] name="input"
                  arguments: Identifier[188,193] name="later"
              body[1]: VariableDeclaration[196,208] kind="let"
                declarations: VariableDeclarator[200,207]
                  id: Identifier[200,205] name="later"
                  init: Literal[206,207] value=1 raw="1"
    handler: CatchClause[214,243]
      param: Identifier[220,221] name="e"
      body: BlockStatement[222,243]
        body: ExpressionStatement[223,242]
          expression: CallExpression[223,242]
            callee: MemberExpression[223,234]
              object: Identifier[223,230] name="console"
              property: Identifier[231,234] name="log"
            arguments: MemberExpression[235,241]
              object: Identifier[235,236] name="e"
              property: Identifier[237,241] name="name"
```

## prints {"mode":"beautify"}: code

```
function sink() {
  console.log("sink");
}
try {
  (
    function () {
      ((input) => sink(input))(later);
      const later = 1;
    }
  )();
} catch (e) {
  console.log(e.name);
}
try {
  (
    function () {
      (
        function (input) {
          return sink(input);
        }
      )(later);
      let later = 1;
    }
  )();
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
function sink(){console.log("sink")}try{(function(){(input=>sink(input))(later);const later=1})()}catch(e){console.log(e.name)}try{(function(){(function(input){return sink(input)})(later);let later=1})()}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
function sink(){console.log("sink")}try{later,sink();let later=1}catch(e){console.log(e.name)}try{later,sink();let later=1}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sink(){console.log("sink")}try{(input=>sink(input))(later);let later=1}catch(e){console.log(e.name)}try{!function(input){sink(input)}(later);let later=1}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
function sink(){console.log("sink")}
try{(function(){ (input=>sink(input))(later); const later=1; })()}catch(e){console.log(e.name)}
try{(function(){ (function(input){return sink(input)})(later); let later=1; })()}catch(e){console.log(e.name)}

```
