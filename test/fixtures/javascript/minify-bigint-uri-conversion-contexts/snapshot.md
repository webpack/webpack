## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] try[26,29] {[30,31] name[32,38] ([38,39] )[39,40] ;[40,41] name[42,49] .[49,50] name[50,53] ([53,54] string[54,58|55,57]="ok" )[58,59] ;[59,60] }[61,62] catch[63,68] ([68,69] name[69,74] )[74,75] {[76,77] name[78,85] .[85,86] name[86,89] ([89,90] name[90,95] .[95,96] name[96,100] )[100,101] ;[101,102] }[103,104] }[105,106] name[107,112] ([112,113] function[113,121] ([121,122] )[122,123] {[124,125] return[126,132] class[133,138] extends[139,146] name[147,156] ([156,157] num[157,160]=10n )[160,161] {[162,163] }[163,164] ;[164,165] }[166,167] )[167,168] ;[168,169] name[170,175] ([175,176] function[176,184] ([184,185] )[185,186] {[187,188] return[189,195] class[196,201] extends[202,209] [[210,211] name[211,220] ([220,221] num[221,224]=10n )[224,225] ][225,226] [[226,227] num[227,228] ][228,229] {[230,231] }[231,232] ;[232,233] }[234,235] )[235,236] ;[236,237] name[238,243] ([243,244] function[244,252] ([252,253] )[253,254] {[255,256] return[257,263] new[264,267] name[268,277] ([277,278] num[278,281]=10n )[281,282] ;[282,283] }[284,285] )[285,286] ;[286,287] name[288,297] ([297,298] num[298,301]=10n ,[301,302] name[303,310] .[310,311] name[311,314] ([314,315] string[315,322|316,321]="extra" )[322,323] )[323,324] ;[324,325] name[326,335] ([335,336] {[336,337] name[337,345] ([345,346] )[346,347] {[348,349] name[350,357] .[357,358] name[358,361] ([361,362] string[362,371|363,370]="convert" )[371,372] ;[372,373] return[374,380] string[381,385|382,384]="10" ;[385,386] }[387,388] }[388,389] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,14] name="check"
    params: Identifier[15,21] name="action"
    body: BlockStatement[23,106]
      body: TryStatement[26,104]
        block: BlockStatement[30,62]
          body[0]: ExpressionStatement[32,41]
            expression: CallExpression[32,40]
              callee: Identifier[32,38] name="action"
          body[1]: ExpressionStatement[42,60]
            expression: CallExpression[42,59]
              callee: MemberExpression[42,53]
                object: Identifier[42,49] name="console"
                property: Identifier[50,53] name="log"
              arguments: Literal[54,58] value="ok" raw="\"ok\""
        handler: CatchClause[63,104]
          param: Identifier[69,74] name="error"
          body: BlockStatement[76,104]
            body: ExpressionStatement[78,102]
              expression: CallExpression[78,101]
                callee: MemberExpression[78,89]
                  object: Identifier[78,85] name="console"
                  property: Identifier[86,89] name="log"
                arguments: MemberExpression[90,100]
                  object: Identifier[90,95] name="error"
                  property: Identifier[96,100] name="name"
  body[1]: ExpressionStatement[107,169]
    expression: CallExpression[107,168]
      callee: Identifier[107,112] name="check"
      arguments: FunctionExpression[113,167]
        body: BlockStatement[124,167]
          body: ReturnStatement[126,165]
            argument: ClassExpression[133,164]
              superClass: CallExpression[147,161]
                callee: Identifier[147,156] name="decodeURI"
                arguments: Literal[157,160] value=10n raw="10n"
              body: ClassBody[162,164]
  body[2]: ExpressionStatement[170,237]
    expression: CallExpression[170,236]
      callee: Identifier[170,175] name="check"
      arguments: FunctionExpression[176,235]
        body: BlockStatement[187,235]
          body: ReturnStatement[189,233]
            argument: ClassExpression[196,232]
              superClass: MemberExpression[210,229] computed
                object: ArrayExpression[210,226]
                  elements: CallExpression[211,225]
                    callee: Identifier[211,220] name="decodeURI"
                    arguments: Literal[221,224] value=10n raw="10n"
                property: Literal[227,228] value=0 raw="0"
              body: ClassBody[230,232]
  body[3]: ExpressionStatement[238,287]
    expression: CallExpression[238,286]
      callee: Identifier[238,243] name="check"
      arguments: FunctionExpression[244,285]
        body: BlockStatement[255,285]
          body: ReturnStatement[257,283]
            argument: NewExpression[264,282]
              callee: Identifier[268,277] name="decodeURI"
              arguments: Literal[278,281] value=10n raw="10n"
  body[4]: ExpressionStatement[288,325]
    expression: CallExpression[288,324]
      callee: Identifier[288,297] name="decodeURI"
      arguments[0]: Literal[298,301] value=10n raw="10n"
      arguments[1]: CallExpression[303,323]
        callee: MemberExpression[303,314]
          object: Identifier[303,310] name="console"
          property: Identifier[311,314] name="log"
        arguments: Literal[315,322] value="extra" raw="\"extra\""
  body[5]: ExpressionStatement[326,391]
    expression: CallExpression[326,390]
      callee: Identifier[326,335] name="decodeURI"
      arguments: ObjectExpression[336,389]
        properties: Property[337,388] method kind="init"
          key: Identifier[337,345] name="toString"
          value: FunctionExpression[345,388]
            body: BlockStatement[348,388]
              body[0]: ExpressionStatement[350,373]
                expression: CallExpression[350,372]
                  callee: MemberExpression[350,361]
                    object: Identifier[350,357] name="console"
                    property: Identifier[358,361] name="log"
                  arguments: Literal[362,371] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[374,386]
                argument: Literal[381,385] value="10" raw="\"10\""
```

## prints {"mode":"beautify"}: code

```
function check(action) {
  try {
    action();
    console.log("ok");
  } catch (error) {
    console.log(error.name);
  }
}
check(function () {
  return class extends(decodeURI(10n)){};
});
check(function () {
  return class extends [decodeURI(10n)][0] {};
});
check(function () {
  return new decodeURI(10n);
});
decodeURI(10n, console.log("extra"));
decodeURI({
  toString() {
    console.log("convert");
    return "10";
  },
});
```

## prints {"mode":"minify"}: code

```
function check(action){try{action();console.log("ok")}catch(error){console.log(error.name)}}check(function(){return class extends(decodeURI(10n)){}});check(function(){return class extends[decodeURI(10n)][0]{}});check(function(){return new decodeURI(10n)});decodeURI(10n,console.log("extra"));decodeURI({toString(){console.log("convert");return"10"}});
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function check(action){try{action(),console.log(`ok`)}catch(error){console.log(error.name)}}check(function(){return class extends(decodeURI(10n)){}}),check(function(){return class extends(decodeURI(10n)){}}),check(function(){return new decodeURI(10n)}),decodeURI(10n,console.log(`extra`)),decodeURI({toString:()=>(console.log(`convert`),`10`)});
```

## prints {"mode":"copy"}: code

```
function check(action) {
 try { action(); console.log("ok"); } catch(error) { console.log(error.name); }
}
check(function() { return class extends decodeURI(10n) {}; });
check(function() { return class extends [decodeURI(10n)][0] {}; });
check(function() { return new decodeURI(10n); });
decodeURI(10n, console.log("extra"));
decodeURI({toString() { console.log("convert"); return "10"; }});

```
