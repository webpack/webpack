## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,21] ([21,22] num[22,25]=10n )[25,26] ,[26,27] name[28,46] ([46,47] num[47,50]=10n )[50,51] )[51,52] ;[52,53] try[54,57] {[58,59] name[60,69] ([69,70] string[70,73|71,72]="%" )[73,74] ;[74,75] }[76,77] catch[78,83] ([83,84] name[84,89] )[89,90] {[91,92] name[93,100] .[100,101] name[101,104] ([104,105] name[105,110] .[110,111] name[111,115] )[115,116] ;[116,117] }[118,119] try[120,123] {[124,125] new[126,129] name[130,139] ([139,140] num[140,143]=10n )[143,144] ;[144,145] }[146,147] catch[148,153] ([153,154] name[154,159] )[159,160] {[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,180] .[180,181] name[181,185] )[185,186] ;[186,187] }[188,189] name[190,199] ([199,200] {[200,201] name[201,209] ([209,210] )[210,211] {[212,213] name[214,221] .[221,222] name[222,225] ([225,226] string[226,235|227,234]="convert" )[235,236] ;[236,237] return[238,244] string[245,249|246,248]="10" ;[249,250] }[251,252] }[252,253] )[253,254] ;[254,255] name[256,265] ([265,266] num[266,269]=10n ,[269,270] name[271,278] .[278,279] name[279,282] ([282,283] string[283,290|284,289]="extra" )[290,291] )[291,292] ;[292,293] ([294,295] function[295,303] ([303,304] name[304,313] )[313,314] {[315,316] name[317,326] ([326,327] num[327,330]=10n )[330,331] ;[331,332] }[333,334] )[334,335] ([335,336] function[336,344] ([344,345] name[345,350] )[350,351] {[352,353] name[354,361] .[361,362] name[362,365] ([365,366] string[366,376|367,375]="shadowed" ,[376,377] name[378,383] )[383,384] ;[384,385] }[386,387] )[387,388] ;[388,389] const[390,395] name[396,404] =[405,406] name[407,416] ;[416,417] try[418,421] {[422,423] name[425,434] =[435,436] function[437,445] ([445,446] name[446,451] )[451,452] {[453,454] name[455,462] .[462,463] name[463,466] ([466,467] string[467,477|468,476]="replaced" ,[477,478] name[479,484] )[484,485] ;[485,486] return[487,493] string[494,507|495,506]="replacement" ;[507,508] }[509,510] ;[510,511] name[513,522] ([522,523] num[523,526]=10n )[526,527] ;[527,528] }[529,530] finally[531,538] {[539,540] name[541,550] =[551,552] name[553,561] ;[561,562] }[563,564] end=565
```

## parses: tree

```
Program[0,565] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: CallExpression[0,52]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,26]
        callee: Identifier[12,21] name="decodeURI"
        arguments: Literal[22,25] value=10n raw="10n"
      arguments[1]: CallExpression[28,51]
        callee: Identifier[28,46] name="decodeURIComponent"
        arguments: Literal[47,50] value=10n raw="10n"
  body[1]: TryStatement[54,119]
    block: BlockStatement[58,77]
      body: ExpressionStatement[60,75]
        expression: CallExpression[60,74]
          callee: Identifier[60,69] name="decodeURI"
          arguments: Literal[70,73] value="%" raw="\"%\""
    handler: CatchClause[78,119]
      param: Identifier[84,89] name="error"
      body: BlockStatement[91,119]
        body: ExpressionStatement[93,117]
          expression: CallExpression[93,116]
            callee: MemberExpression[93,104]
              object: Identifier[93,100] name="console"
              property: Identifier[101,104] name="log"
            arguments: MemberExpression[105,115]
              object: Identifier[105,110] name="error"
              property: Identifier[111,115] name="name"
  body[2]: TryStatement[120,189]
    block: BlockStatement[124,147]
      body: ExpressionStatement[126,145]
        expression: NewExpression[126,144]
          callee: Identifier[130,139] name="decodeURI"
          arguments: Literal[140,143] value=10n raw="10n"
    handler: CatchClause[148,189]
      param: Identifier[154,159] name="error"
      body: BlockStatement[161,189]
        body: ExpressionStatement[163,187]
          expression: CallExpression[163,186]
            callee: MemberExpression[163,174]
              object: Identifier[163,170] name="console"
              property: Identifier[171,174] name="log"
            arguments: MemberExpression[175,185]
              object: Identifier[175,180] name="error"
              property: Identifier[181,185] name="name"
  body[3]: ExpressionStatement[190,255]
    expression: CallExpression[190,254]
      callee: Identifier[190,199] name="decodeURI"
      arguments: ObjectExpression[200,253]
        properties: Property[201,252] method kind="init"
          key: Identifier[201,209] name="toString"
          value: FunctionExpression[209,252]
            body: BlockStatement[212,252]
              body[0]: ExpressionStatement[214,237]
                expression: CallExpression[214,236]
                  callee: MemberExpression[214,225]
                    object: Identifier[214,221] name="console"
                    property: Identifier[222,225] name="log"
                  arguments: Literal[226,235] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[238,250]
                argument: Literal[245,249] value="10" raw="\"10\""
  body[4]: ExpressionStatement[256,293]
    expression: CallExpression[256,292]
      callee: Identifier[256,265] name="decodeURI"
      arguments[0]: Literal[266,269] value=10n raw="10n"
      arguments[1]: CallExpression[271,291]
        callee: MemberExpression[271,282]
          object: Identifier[271,278] name="console"
          property: Identifier[279,282] name="log"
        arguments: Literal[283,290] value="extra" raw="\"extra\""
  body[5]: ExpressionStatement[294,389]
    expression: CallExpression[294,388]
      callee: FunctionExpression[295,334]
        params: Identifier[304,313] name="decodeURI"
        body: BlockStatement[315,334]
          body: ExpressionStatement[317,332]
            expression: CallExpression[317,331]
              callee: Identifier[317,326] name="decodeURI"
              arguments: Literal[327,330] value=10n raw="10n"
      arguments: FunctionExpression[336,387]
        params: Identifier[345,350] name="value"
        body: BlockStatement[352,387]
          body: ExpressionStatement[354,385]
            expression: CallExpression[354,384]
              callee: MemberExpression[354,365]
                object: Identifier[354,361] name="console"
                property: Identifier[362,365] name="log"
              arguments[0]: Literal[366,376] value="shadowed" raw="\"shadowed\""
              arguments[1]: Identifier[378,383] name="value"
  body[6]: VariableDeclaration[390,417] kind="const"
    declarations: VariableDeclarator[396,416]
      id: Identifier[396,404] name="original"
      init: Identifier[407,416] name="decodeURI"
  body[7]: TryStatement[418,564]
    block: BlockStatement[422,530]
      body[0]: ExpressionStatement[425,511]
        expression: AssignmentExpression[425,510] operator="="
          left: Identifier[425,434] name="decodeURI"
          right: FunctionExpression[437,510]
            params: Identifier[446,451] name="value"
            body: BlockStatement[453,510]
              body[0]: ExpressionStatement[455,486]
                expression: CallExpression[455,485]
                  callee: MemberExpression[455,466]
                    object: Identifier[455,462] name="console"
                    property: Identifier[463,466] name="log"
                  arguments[0]: Literal[467,477] value="replaced" raw="\"replaced\""
                  arguments[1]: Identifier[479,484] name="value"
              body[1]: ReturnStatement[487,508]
                argument: Literal[494,507] value="replacement" raw="\"replacement\""
      body[1]: ExpressionStatement[513,528]
        expression: CallExpression[513,527]
          callee: Identifier[513,522] name="decodeURI"
          arguments: Literal[523,526] value=10n raw="10n"
    finalizer: BlockStatement[539,564]
      body: ExpressionStatement[541,562]
        expression: AssignmentExpression[541,561] operator="="
          left: Identifier[541,550] name="decodeURI"
          right: Identifier[553,561] name="original"
```

## prints {"mode":"beautify"}: code

```
console.log(decodeURI(10n), decodeURIComponent(10n));
try {
  decodeURI("%");
} catch (error) {
  console.log(error.name);
}
try {
  new decodeURI(10n);
} catch (error) {
  console.log(error.name);
}
decodeURI({
  toString() {
    console.log("convert");
    return "10";
  },
});
decodeURI(10n, console.log("extra"));
(
  function (decodeURI) {
    decodeURI(10n);
  }
)(function (value) {
  console.log("shadowed", value);
});
const original = decodeURI;
try {
  decodeURI = function (value) {
    console.log("replaced", value);
    return "replacement";
  };
  decodeURI(10n);
} finally {
  decodeURI = original;
}
```

## prints {"mode":"minify"}: code

```
console.log(decodeURI(10n),decodeURIComponent(10n));try{decodeURI("%")}catch(error){console.log(error.name)}try{new decodeURI(10n)}catch(error){console.log(error.name)}decodeURI({toString(){console.log("convert");return"10"}});decodeURI(10n,console.log("extra"));(function(decodeURI){decodeURI(10n)})(function(value){console.log("shadowed",value)});const original=decodeURI;try{decodeURI=function(value){console.log("replaced",value);return"replacement"};decodeURI(10n)}finally{decodeURI=original}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
console.log(decodeURI(10n),decodeURIComponent(10n));try{decodeURI(`%`)}catch(error){console.log(error.name)}try{new decodeURI(10n)}catch(error){console.log(error.name)}decodeURI({toString:()=>(console.log(`convert`),`10`)});decodeURI(10n,console.log(`extra`));console.log(`shadowed`,10n);const original=decodeURI;try{decodeURI=function(value){return console.log(`replaced`,value),`replacement`};decodeURI(10n)}finally{decodeURI=original}
```

## prints {"mode":"copy"}: code

```
console.log(decodeURI(10n), decodeURIComponent(10n));
try { decodeURI("%"); } catch(error) { console.log(error.name); }
try { new decodeURI(10n); } catch(error) { console.log(error.name); }
decodeURI({toString() { console.log("convert"); return "10"; }});
decodeURI(10n, console.log("extra"));
(function(decodeURI) { decodeURI(10n); })(function(value) { console.log("shadowed", value); });
const original = decodeURI;
try {
 decodeURI = function(value) { console.log("replaced", value); return "replacement"; };
 decodeURI(10n);
} finally { decodeURI = original; }

```
