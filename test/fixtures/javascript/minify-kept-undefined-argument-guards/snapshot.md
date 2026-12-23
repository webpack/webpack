## tokenizes: tokens

```
const[0,5] name[6,11] =[11,12] name[12,21] ;[21,22] name[23,30] .[30,31] name[31,34] ([34,35] name[35,40] )[40,41] ,[41,42] name[42,49] .[49,50] name[50,53] ([53,54] name[54,59] )[59,60] ;[60,61] try[62,65] {[66,67] name[68,75] .[75,76] name[76,79] ([79,80] name[80,85] )[85,86] ;[86,87] }[88,89] catch[90,95] ([95,96] name[96,101] )[101,102] {[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,122] .[122,123] name[123,127] )[127,128] ;[128,129] }[130,131] const[132,137] name[138,143] =[143,144] name[144,153] ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] name[167,172] )[172,173] ;[173,174] function[175,183] name[184,190] ([190,191] )[191,192] {[193,194] return[195,201] name[202,206] ;[206,207] }[208,209] try[210,213] {[214,215] name[216,223] .[223,224] name[224,227] ([227,228] name[228,234] ([234,235] )[235,236] )[236,237] ;[237,238] }[239,240] catch[241,246] ([246,247] name[247,252] )[252,253] {[254,255] name[256,263] .[263,264] name[264,267] ([267,268] name[268,273] .[273,274] name[274,278] )[278,279] ;[279,280] }[281,282] const[283,288] name[289,293] =[293,294] name[294,303] ;[303,304] name[305,312] .[312,313] name[313,316] ([316,317] name[317,321] )[321,322] ;[322,323] ([324,325] function[325,333] ([333,334] name[334,343] )[343,344] {[345,346] const[347,352] name[353,361] =[361,362] name[362,371] ;[371,372] name[372,379] .[379,380] name[380,383] ([383,384] name[384,392] )[392,393] ,[393,394] name[394,401] .[401,402] name[402,405] ([405,406] name[406,414] )[414,415] ;[415,416] }[417,418] )[418,419] ([419,420] num[420,421] )[421,422] ;[422,423] name[424,427] name[428,435] =[435,436] name[436,445] ;[445,446] function[447,455] name[456,462] ([462,463] name[463,468] )[468,469] {[470,471] name[472,479] .[479,480] name[480,483] ([483,484] name[484,489] )[489,490] ;[490,491] name[492,499] =[499,500] num[500,501] ;[501,502] }[503,504] name[505,511] ([511,512] name[512,519] )[519,520] ,[520,521] name[521,527] ([527,528] name[528,535] )[535,536] ;[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,11] name="alpha"
      init: Identifier[12,21] name="undefined"
  body[1]: ExpressionStatement[23,61]
    expression: SequenceExpression[23,60]
      expressions[0]: CallExpression[23,41]
        callee: MemberExpression[23,34]
          object: Identifier[23,30] name="console"
          property: Identifier[31,34] name="log"
        arguments: Identifier[35,40] name="alpha"
      expressions[1]: CallExpression[42,60]
        callee: MemberExpression[42,53]
          object: Identifier[42,49] name="console"
          property: Identifier[50,53] name="log"
        arguments: Identifier[54,59] name="alpha"
  body[2]: TryStatement[62,131]
    block: BlockStatement[66,89]
      body: ExpressionStatement[68,87]
        expression: CallExpression[68,86]
          callee: MemberExpression[68,79]
            object: Identifier[68,75] name="console"
            property: Identifier[76,79] name="log"
          arguments: Identifier[80,85] name="early"
    handler: CatchClause[90,131]
      param: Identifier[96,101] name="error"
      body: BlockStatement[103,131]
        body: ExpressionStatement[105,129]
          expression: CallExpression[105,128]
            callee: MemberExpression[105,116]
              object: Identifier[105,112] name="console"
              property: Identifier[113,116] name="log"
            arguments: MemberExpression[117,127]
              object: Identifier[117,122] name="error"
              property: Identifier[123,127] name="name"
  body[3]: VariableDeclaration[132,154] kind="const"
    declarations: VariableDeclarator[138,153]
      id: Identifier[138,143] name="early"
      init: Identifier[144,153] name="undefined"
  body[4]: ExpressionStatement[155,174]
    expression: CallExpression[155,173]
      callee: MemberExpression[155,166]
        object: Identifier[155,162] name="console"
        property: Identifier[163,166] name="log"
      arguments: Identifier[167,172] name="early"
  body[5]: FunctionDeclaration[175,209]
    id: Identifier[184,190] name="nested"
    body: BlockStatement[193,209]
      body: ReturnStatement[195,207]
        argument: Identifier[202,206] name="late"
  body[6]: TryStatement[210,282]
    block: BlockStatement[214,240]
      body: ExpressionStatement[216,238]
        expression: CallExpression[216,237]
          callee: MemberExpression[216,227]
            object: Identifier[216,223] name="console"
            property: Identifier[224,227] name="log"
          arguments: CallExpression[228,236]
            callee: Identifier[228,234] name="nested"
    handler: CatchClause[241,282]
      param: Identifier[247,252] name="error"
      body: BlockStatement[254,282]
        body: ExpressionStatement[256,280]
          expression: CallExpression[256,279]
            callee: MemberExpression[256,267]
              object: Identifier[256,263] name="console"
              property: Identifier[264,267] name="log"
            arguments: MemberExpression[268,278]
              object: Identifier[268,273] name="error"
              property: Identifier[274,278] name="name"
  body[7]: VariableDeclaration[283,304] kind="const"
    declarations: VariableDeclarator[289,303]
      id: Identifier[289,293] name="late"
      init: Identifier[294,303] name="undefined"
  body[8]: ExpressionStatement[305,323]
    expression: CallExpression[305,322]
      callee: MemberExpression[305,316]
        object: Identifier[305,312] name="console"
        property: Identifier[313,316] name="log"
      arguments: Identifier[317,321] name="late"
  body[9]: ExpressionStatement[324,423]
    expression: CallExpression[324,422]
      callee: FunctionExpression[325,418]
        params: Identifier[334,343] name="undefined"
        body: BlockStatement[345,418]
          body[0]: VariableDeclaration[347,372] kind="const"
            declarations: VariableDeclarator[353,371]
              id: Identifier[353,361] name="shadowed"
              init: Identifier[362,371] name="undefined"
          body[1]: ExpressionStatement[372,416]
            expression: SequenceExpression[372,415]
              expressions[0]: CallExpression[372,393]
                callee: MemberExpression[372,383]
                  object: Identifier[372,379] name="console"
                  property: Identifier[380,383] name="log"
                arguments: Identifier[384,392] name="shadowed"
              expressions[1]: CallExpression[394,415]
                callee: MemberExpression[394,405]
                  object: Identifier[394,401] name="console"
                  property: Identifier[402,405] name="log"
                arguments: Identifier[406,414] name="shadowed"
      arguments: Literal[420,421] value=7 raw="7"
  body[10]: VariableDeclaration[424,446] kind="let"
    declarations: VariableDeclarator[428,445]
      id: Identifier[428,435] name="mutable"
      init: Identifier[436,445] name="undefined"
  body[11]: FunctionDeclaration[447,504]
    id: Identifier[456,462] name="change"
    params: Identifier[463,468] name="value"
    body: BlockStatement[470,504]
      body[0]: ExpressionStatement[472,491]
        expression: CallExpression[472,490]
          callee: MemberExpression[472,483]
            object: Identifier[472,479] name="console"
            property: Identifier[480,483] name="log"
          arguments: Identifier[484,489] name="value"
      body[1]: ExpressionStatement[492,502]
        expression: AssignmentExpression[492,501] operator="="
          left: Identifier[492,499] name="mutable"
          right: Literal[500,501] value=7 raw="7"
  body[12]: ExpressionStatement[505,537]
    expression: SequenceExpression[505,536]
      expressions[0]: CallExpression[505,520]
        callee: Identifier[505,511] name="change"
        arguments: Identifier[512,519] name="mutable"
      expressions[1]: CallExpression[521,536]
        callee: Identifier[521,527] name="change"
        arguments: Identifier[528,535] name="mutable"
```

## prints {"mode":"beautify"}: code

```
const alpha = undefined;
console.log(alpha), console.log(alpha);
try {
  console.log(early);
} catch (error) {
  console.log(error.name);
}
const early = undefined;
console.log(early);
function nested() {
  return late;
}
try {
  console.log(nested());
} catch (error) {
  console.log(error.name);
}
const late = undefined;
console.log(late);
(
  function (undefined) {
    const shadowed = undefined;
    console.log(shadowed), console.log(shadowed);
  }
)(7);
let mutable = undefined;
function change(value) {
  console.log(value);
  mutable = 7;
}
change(mutable), change(mutable);
```

## prints {"mode":"minify"}: code

```
const alpha=undefined;console.log(alpha),console.log(alpha);try{console.log(early)}catch(error){console.log(error.name)}const early=undefined;console.log(early);function nested(){return late}try{console.log(nested())}catch(error){console.log(error.name)}const late=undefined;console.log(late);(function(undefined){const shadowed=undefined;console.log(shadowed),console.log(shadowed)})(7);let mutable=undefined;function change(value){console.log(value);mutable=7}change(mutable),change(mutable);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false}: code

```
const alpha=void 0;console.log(void 0),console.log(void 0);try{console.log(early)}catch(error){console.log(error.name)}const early=void 0;console.log(void 0);function nested(){return late}try{console.log(nested())}catch(error){console.log(error.name)}const late=void 0;console.log(void 0),console.log(7),console.log(7);let mutable;function change(value){console.log(value),mutable=7}change(mutable),change(mutable);
```

## prints {"mode":"copy"}: code

```
const alpha=undefined;
console.log(alpha),console.log(alpha);
try { console.log(early); } catch(error) { console.log(error.name); }
const early=undefined;
console.log(early);
function nested() { return late; }
try { console.log(nested()); } catch(error) { console.log(error.name); }
const late=undefined;
console.log(late);
(function(undefined) { const shadowed=undefined;console.log(shadowed),console.log(shadowed); })(7);
let mutable=undefined;
function change(value) { console.log(value); mutable=7; }
change(mutable),change(mutable);

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
const alpha=void 0;console.log(void 0),console.log(void 0);try{console.log(early)}catch(error){console.log(error.name)}const early=void 0;console.log(void 0);function nested(){return late}try{console.log(nested())}catch(error){console.log(error.name)}const late=void 0;console.log(void 0),console.log(7),console.log(7);let mutable;function change(value){console.log(value),mutable=7}change(mutable),change(mutable);
```

## prints {"mode":"minify","compress":{"ecma":2020,"reduce_vars":false},"mangle":false,"ecma":2020}: code

```
const alpha=void 0;console.log(alpha),console.log(alpha);try{console.log(early)}catch(error){console.log(error.name)}const early=void 0;console.log(early);function nested(){return late}try{console.log(nested())}catch(error){console.log(error.name)}const late=void 0;console.log(late),console.log(7),console.log(7);let mutable;function change(value){console.log(value),mutable=7}change(mutable),change(mutable);
```

## prints {"mode":"minify","compress":{"ecma":2020,"evaluate":false},"mangle":false,"ecma":2020}: code

```
const alpha=void 0;console.log(alpha),console.log(alpha);try{console.log(early)}catch(error){console.log(error.name)}const early=void 0;console.log(early);function nested(){return late}try{console.log(nested())}catch(error){console.log(error.name)}const late=void 0;console.log(late),console.log(7),console.log(7);let mutable;function change(value){console.log(value),mutable=7}change(mutable),change(mutable);
```
